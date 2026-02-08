import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { Dialog } from './Dialog';
import React from 'react';

// Mock the Portal since it's not supported in JSDOM out of the box in the same way
// But testing-library handles it usually. Let's see if we need to mock it.
// Actually, JSDOM supports portals.

describe('Dialog', () => {
    it('should not render when isOpen is false', () => {
        render(
            <Dialog isOpen={false} title="Test Dialog" onClose={() => { }}>
                <p>Dialog Content</p>
            </Dialog>
        );
        expect(screen.queryByText('Test Dialog')).not.toBeInTheDocument();
    });

    it('should render when isOpen is true', () => {
        render(
            <Dialog isOpen={true} title="Test Dialog" onClose={() => { }}>
                <p>Dialog Content</p>
            </Dialog>
        );
        expect(screen.getByText('Test Dialog')).toBeInTheDocument();
        expect(screen.getByText('Dialog Content')).toBeInTheDocument();
    });

    it('should call onClose when close button is clicked', () => {
        const onClose = vi.fn();
        render(
            <Dialog isOpen={true} title="Test Dialog" onClose={onClose}>
                <p>Dialog Content</p>
            </Dialog>
        );
        const closeButton = screen.getByLabelText('Close');
        fireEvent.click(closeButton);
        expect(onClose).toHaveBeenCalledTimes(1);
    });

    it('should call onClose when Cancel button is clicked', () => {
        const onClose = vi.fn();
        render(
            <Dialog isOpen={true} title="Test Dialog" onClose={onClose}>
                <p>Dialog Content</p>
            </Dialog>
        );
        const cancelButton = screen.getByText('Cancel');
        fireEvent.click(cancelButton);
        expect(onClose).toHaveBeenCalledTimes(1);
    });

    it('should call onSubmit when Submit button is clicked', () => {
        const onSubmit = vi.fn();
        render(
            <Dialog isOpen={true} title="Test Dialog" onClose={() => { }} onSubmit={onSubmit}>
                <p>Dialog Content</p>
            </Dialog>
        );
        const submitButton = screen.getByText('Submit');
        fireEvent.click(submitButton);
        expect(onSubmit).toHaveBeenCalledTimes(1);
    });

    it('should close on ESC key press', () => {
        const onClose = vi.fn();
        render(
            <Dialog isOpen={true} title="Test Dialog" onClose={onClose}>
                <p>Dialog Content</p>
            </Dialog>
        );
        fireEvent.keyDown(document, { key: 'Escape' });
        expect(onClose).toHaveBeenCalledTimes(1);
    });

    it('should render custom footer if provided', () => {
        render(
            <Dialog
                isOpen={true}
                title="Test Dialog"
                onClose={() => { }}
                footer={<button>Custom Action</button>}
            >
                <p>Dialog Content</p>
            </Dialog>
        );
        expect(screen.getByText('Custom Action')).toBeInTheDocument();
        expect(screen.queryByText('Submit')).not.toBeInTheDocument();
        expect(screen.queryByText('Cancel')).not.toBeInTheDocument();
    });
});
