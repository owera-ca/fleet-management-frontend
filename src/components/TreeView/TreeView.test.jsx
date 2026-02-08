import { render, screen, waitFor, fireEvent, within } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import TreeView from './TreeView';
import { treeViewApi } from './TreeView.api';

// Mock the API module
vi.mock('./TreeView.api', () => ({
    treeViewApi: {
        getOrgNodes: vi.fn(),
        createOrgNode: vi.fn(),
        updateOrgNode: vi.fn(),
        deleteOrgNode: vi.fn(),
    },
}));

// Mock window.prompt and window.confirm
global.prompt = vi.fn();
global.confirm = vi.fn();
// Mock window.alert to avoid messy output in tests
global.alert = vi.fn();

const mockTreeData = [
    {
        id: 1,
        name: 'Headquarters',
        type: 'DEPARTMENT',
        children: [
            {
                id: 2,
                name: 'HR',
                type: 'DEPARTMENT',
                children: []
            },
            {
                id: 3,
                name: 'Engineering',
                type: 'DEPARTMENT',
                children: [
                    {
                        id: 4,
                        name: 'Frontend Team',
                        type: 'TEAM',
                        children: []
                    }
                ]
            }
        ]
    }
];

describe('TreeView Component', () => {
    beforeEach(() => {
        vi.clearAllMocks();
        // Reset successful API responses by default
        treeViewApi.getOrgNodes.mockResolvedValue(mockTreeData);
    });

    it('renders loading state initially', () => {
        // Resolve promise manually if needed, but here we just check initial render
        treeViewApi.getOrgNodes.mockImplementation(() => new Promise(() => { }));
        render(<TreeView />);
        expect(screen.getByText(/Loading directory.../i)).toBeInTheDocument();
    });

    it('renders tree data after fetching', async () => {
        render(<TreeView />);

        await waitFor(() => {
            expect(screen.getByText('Headquarters')).toBeInTheDocument();
        });

        // Children should be present in the DOM but maybe hidden?
        // OrgNode logic: if not expanded, children container is not rendered.
        // So 'HR' should NOT be visible yet if default is collapsed.
        expect(screen.queryByText('HR')).not.toBeInTheDocument();
    });

    it('handles API error', async () => {
        treeViewApi.getOrgNodes.mockRejectedValue(new Error('API Error'));
        render(<TreeView />);

        await waitFor(() => {
            expect(screen.getByText(/Failed to load organization tree/i)).toBeInTheDocument();
        });
    });

    it('expands node to show children', async () => {
        render(<TreeView />);
        await waitFor(() => screen.getByText('Headquarters'));

        // Initially HR is not visible
        expect(screen.queryByText('HR')).not.toBeInTheDocument();

        // Find the toggle button (chevron)
        // The structure in OrgNode: 
        // div (row) -> div (toggle) -> Chevron
        // We can find the row by text 'Headquarters'
        const headquartersNode = screen.getByText('Headquarters').closest('.select-none');
        // The toggle is the first div inside the row container (OrgNode uses flex)
        // Let's find the chevron container. It has onClick handler.
        // We can query selector inside the node.
        const toggleBtn = headquartersNode.querySelector('.cursor-pointer > div:first-child');

        fireEvent.click(toggleBtn);

        // Now HR should be visible
        await waitFor(() => {
            expect(screen.getByText('HR')).toBeInTheDocument();
            expect(screen.getByText('Engineering')).toBeInTheDocument();
        });
    });

    it('selects a node on click', async () => {
        render(<TreeView />);
        await waitFor(() => screen.getByText('Headquarters'));

        const nodeText = screen.getByText('Headquarters');
        const nodeRow = nodeText.closest('.group'); // The clickable row has 'group' class

        // Verify initial state (not selected)
        expect(nodeRow).not.toHaveClass('bg-blue-50');

        fireEvent.click(nodeRow);

        // Verify selected state
        await waitFor(() => {
            // Re-query primarily because class expands/changes
            const selectedNodeRow = screen.getByText('Headquarters').closest('.group');
            expect(selectedNodeRow).toHaveClass('bg-blue-50');
        });
    });

    it('adds a root node', async () => {
        render(<TreeView />);
        await waitFor(() => screen.getByText('Organization Structure'));

        const addRootBtn = screen.getByTitle('Add Root Node');

        // Mock prompt
        global.prompt.mockReturnValue('New Root');
        treeViewApi.createOrgNode.mockResolvedValue({ id: 99, name: 'New Root' }); // return doesn't matter much as we refetch

        fireEvent.click(addRootBtn);

        expect(global.prompt).toHaveBeenCalledWith(expect.stringContaining('Enter name'));

        await waitFor(() => {
            expect(treeViewApi.createOrgNode).toHaveBeenCalledWith({
                name: 'New Root',
                parent_id: null
            });
            expect(treeViewApi.getOrgNodes).toHaveBeenCalledTimes(2); // Initial + After add
        });
    });

    it('adds a child node', async () => {
        render(<TreeView />);
        await waitFor(() => screen.getByText('Headquarters'));

        // Hover over node to see actions (css opacity), but for click event we don't need to hover.
        const addChildBtn = screen.getAllByTitle('Add Child')[0]; // First one corresponds to Headquarters

        global.prompt.mockReturnValue('New Child');
        treeViewApi.createOrgNode.mockResolvedValue({});

        fireEvent.click(addChildBtn);

        expect(global.prompt).toHaveBeenCalledWith(expect.stringContaining('Enter name for child'));

        await waitFor(() => {
            expect(treeViewApi.createOrgNode).toHaveBeenCalledWith({
                name: 'New Child',
                parent_id: 1 // Headquarters ID
            });
            expect(treeViewApi.getOrgNodes).toHaveBeenCalledTimes(2);
        });
    });

    it('edits a node', async () => {
        render(<TreeView />);
        await waitFor(() => screen.getByText('Headquarters'));

        const editBtn = screen.getAllByTitle('Edit Node')[0];

        global.prompt.mockReturnValue('Updated Name');
        treeViewApi.updateOrgNode.mockResolvedValue({});

        fireEvent.click(editBtn);

        expect(global.prompt).toHaveBeenCalledWith(expect.stringContaining('Enter new name'), 'Headquarters');

        await waitFor(() => {
            expect(treeViewApi.updateOrgNode).toHaveBeenCalledWith(1, { name: 'Updated Name' });
            expect(treeViewApi.getOrgNodes).toHaveBeenCalledTimes(2);
        });
    });

    it('deletes a node', async () => {
        render(<TreeView />);
        await waitFor(() => screen.getByText('Headquarters'));

        const deleteBtn = screen.getAllByTitle('Delete Node')[0];

        global.confirm.mockReturnValue(true);
        treeViewApi.deleteOrgNode.mockResolvedValue({});

        fireEvent.click(deleteBtn);

        expect(global.confirm).toHaveBeenCalledWith(expect.stringContaining('Are you sure'));

        await waitFor(() => {
            expect(treeViewApi.deleteOrgNode).toHaveBeenCalledWith(1);
            expect(treeViewApi.getOrgNodes).toHaveBeenCalledTimes(2);
        });
    });

    it('does not add node if prompt is cancelled', async () => {
        render(<TreeView />);
        await waitFor(() => screen.getByTitle('Add Root Node'));

        const addRootBtn = screen.getByTitle('Add Root Node');
        global.prompt.mockReturnValue(null); // Cancel

        fireEvent.click(addRootBtn);

        expect(treeViewApi.createOrgNode).not.toHaveBeenCalled();
    });

    it('handles add node error gracefully', async () => {
        render(<TreeView />);
        await waitFor(() => screen.getByTitle('Add Root Node'));

        const addRootBtn = screen.getByTitle('Add Root Node');
        global.prompt.mockReturnValue('Bad Node');
        treeViewApi.createOrgNode.mockRejectedValue(new Error('Failed'));

        fireEvent.click(addRootBtn);

        await waitFor(() => {
            expect(global.alert).toHaveBeenCalledWith(expect.stringContaining('Failed to add node'));
        });
    });
});
