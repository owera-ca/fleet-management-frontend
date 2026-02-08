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

// Mock window.alert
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
        treeViewApi.getOrgNodes.mockImplementation(() => new Promise(() => { }));
        render(<TreeView />);
        expect(screen.getByText(/Loading directory.../i)).toBeInTheDocument();
    });

    it('renders tree data after fetching', async () => {
        render(<TreeView />);

        await waitFor(() => {
            expect(screen.getByText('Headquarters')).toBeInTheDocument();
        });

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

        expect(screen.queryByText('HR')).not.toBeInTheDocument();

        const headquartersNode = screen.getByText('Headquarters').closest('.select-none');
        const toggleBtn = headquartersNode.querySelector('.cursor-pointer > div:first-child');

        fireEvent.click(toggleBtn);

        await waitFor(() => {
            expect(screen.getByText('HR')).toBeInTheDocument();
            expect(screen.getByText('Engineering')).toBeInTheDocument();
        });
    });

    it('adds a root node via dialog', async () => {
        render(<TreeView />);
        await waitFor(() => screen.getByText('Organization Structure'));

        const addRootBtn = screen.getByTitle('Add Root Node');
        fireEvent.click(addRootBtn);

        // Verify Dialog opens
        expect(screen.getByRole('dialog')).toBeInTheDocument();
        expect(screen.getByText('Add Root Node')).toBeInTheDocument();

        const input = screen.getByPlaceholderText('Enter node name');
        fireEvent.change(input, { target: { value: 'New Root' } });

        const submitBtn = screen.getByText('Add');
        treeViewApi.createOrgNode.mockResolvedValue({ id: 99, name: 'New Root' });

        fireEvent.click(submitBtn);

        await waitFor(() => {
            expect(treeViewApi.createOrgNode).toHaveBeenCalledWith({
                name: 'New Root',
                parent_id: null
            });
            expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
            expect(treeViewApi.getOrgNodes).toHaveBeenCalledTimes(2);
        });
    });

    it('adds a child node via dialog', async () => {
        render(<TreeView />);
        await waitFor(() => screen.getByText('Headquarters'));

        const addChildBtn = screen.getAllByTitle('Add Child')[0];
        fireEvent.click(addChildBtn);

        expect(screen.getByRole('dialog')).toBeInTheDocument();
        expect(screen.getByText('Add Child to Headquarters')).toBeInTheDocument();

        const input = screen.getByPlaceholderText('Enter node name');
        fireEvent.change(input, { target: { value: 'New Child' } });

        const submitBtn = screen.getByText('Add');
        treeViewApi.createOrgNode.mockResolvedValue({});

        fireEvent.click(submitBtn);

        await waitFor(() => {
            expect(treeViewApi.createOrgNode).toHaveBeenCalledWith({
                name: 'New Child',
                parent_id: 1
            });
            expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
        });
    });

    it('edits a node via dialog', async () => {
        render(<TreeView />);
        await waitFor(() => screen.getByText('Headquarters'));

        const editBtn = screen.getAllByTitle('Edit Node')[0];
        fireEvent.click(editBtn);

        expect(screen.getByRole('dialog')).toBeInTheDocument();
        expect(screen.getByText('Edit Headquarters')).toBeInTheDocument();

        const input = screen.getByDisplayValue('Headquarters');
        fireEvent.change(input, { target: { value: 'Updated Name' } });

        const saveBtn = screen.getByText('Save');
        treeViewApi.updateOrgNode.mockResolvedValue({});

        fireEvent.click(saveBtn);

        await waitFor(() => {
            expect(treeViewApi.updateOrgNode).toHaveBeenCalledWith(1, { name: 'Updated Name' });
            expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
        });
    });

    it('deletes a node via confirmation dialog', async () => {
        render(<TreeView />);
        await waitFor(() => screen.getByText('Headquarters'));

        const deleteBtn = screen.getAllByTitle('Delete Node')[0];
        fireEvent.click(deleteBtn);

        expect(screen.getByRole('dialog')).toBeInTheDocument();
        expect(screen.getByText('Delete Headquarters')).toBeInTheDocument();
        expect(screen.getByText(/Are you sure you want to delete/)).toBeInTheDocument();

        const confirmBtn = screen.getByText('Delete');
        treeViewApi.deleteOrgNode.mockResolvedValue({});

        fireEvent.click(confirmBtn);

        await waitFor(() => {
            expect(treeViewApi.deleteOrgNode).toHaveBeenCalledWith(1);
            expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
        });
    });

    it('closes dialog on cancel', async () => {
        render(<TreeView />);
        await waitFor(() => screen.getByTitle('Add Root Node'));

        fireEvent.click(screen.getByTitle('Add Root Node'));
        expect(screen.getByRole('dialog')).toBeInTheDocument();

        fireEvent.click(screen.getByText('Cancel'));

        await waitFor(() => {
            expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
            expect(treeViewApi.createOrgNode).not.toHaveBeenCalled();
        });
    });
});

