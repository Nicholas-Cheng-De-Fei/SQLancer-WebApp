import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import Comments from './Comments';

// Hoisted mocks
const { mockAddComment, mockRetrieveReport, mockAddCorrectComment } = vi.hoisted(() => ({
    mockAddComment: vi.fn(),
    mockRetrieveReport: vi.fn(),
    mockAddCorrectComment: vi.fn()
}));

vi.mock('next/navigation', () => ({
    useSearchParams: () => ({
        get: (param) => {
            if (param === 'docId') return 'test-doc-id';
            if (param === 'dbms') return 'test-dbms';
            return null;
        }
    })
}));

vi.mock('@/app/firebase/firestore', () => ({
    addCommentToReport: mockAddComment,
    retrieveBugReport: mockRetrieveReport,
    addCorrectComment: mockAddCorrectComment
}));

describe('Comments Component - No Comments Yet Message', () => {
    it('renders "No Comments Yet" message when there are no comments and user is not logged in', async () => {
        // Mock retrieveBugReport to return an empty comment thread
        const { retrieveBugReport } = await import('@/app/firebase/firestore');
        retrieveBugReport.mockResolvedValue({
            comments: [],
            correct_comment: -1
        });

        const mockProps = {
            data: { uid: 'test-author-id' },
            userID: 'test-user-id',
            userName: 'Test User',
            isLoggedIn: false
        };

        render(<Comments {...mockProps} />);

        // Wait for "No Comments Yet" message to appear
        expect(await screen.findByText('No Comments Yet')).toBeInTheDocument();
        expect(screen.getByText('(login to add comments)')).toBeInTheDocument();
    });
});

describe('Comments Component', () => {
    const mockCommentData = {
        data: { uid: 'test-author-id' },
        userID: 'test-user-id', // Current user is not the author
        userName: 'Test User',
        isLoggedIn: true
    };

    const mockComments = {
        comments: [
            {
                content: 'First comment',
                userID: 'user1',
                username: 'User One',
                createdAt: '2023-01-01T00:00:00.000Z'
            }
        ],
        correct_comment: -1
    };

    beforeEach(() => {
        vi.resetAllMocks();
        mockRetrieveReport.mockResolvedValue(mockComments);
    });

    it('renders loading state initially', async () => {
        render(<Comments {...mockCommentData} />);
        expect(screen.getByText('Loading...')).toBeInTheDocument();
        await waitFor(() => expect(mockRetrieveReport).toHaveBeenCalled());
    });

    it('displays comments when loaded', async () => {
        render(<Comments {...mockCommentData} />);
        await waitFor(() => {
            expect(screen.getByText('First comment')).toBeInTheDocument();
        });
    });

    it('submits valid comment', async () => {
        render(<Comments {...mockCommentData} />);

        await waitFor(() => screen.getByText('Comments'));
        const input = screen.getByPlaceholderText('Add a comment...');
        fireEvent.change(input, { target: { value: 'New comment' } });
        fireEvent.click(screen.getByText('Post'));

        await waitFor(() => {
            expect(mockAddComment).toHaveBeenCalledWith(
                'test-dbms',
                'test-doc-id',
                expect.arrayContaining([expect.objectContaining({ content: 'New comment' })])
            );
        });
    });
    it('handles comment approval', async () => {
        // Set up mock data with correct permissions
        const authorProps = {
            data: { uid: 'test-author-id' },  // Report author ID
            userID: 'test-author-id',         // Current user is the author
            userName: 'Test User',
            isLoggedIn: true
        };

        render(<Comments {...authorProps} />);

        // Wait for component to load and buttons to appear
        let approveButton = await screen.findByRole('button', { name: /Mark as Answer/i });

        // Mark comment
        fireEvent.click(approveButton);

        // Verify Firebase call
        await waitFor(() => {
            expect(mockAddCorrectComment).toHaveBeenCalledWith('test-dbms', 'test-doc-id', 0);
        });

        // Verify UI feedback
        expect(await screen.findByText('Unmark as Answer')).toBeInTheDocument();

        // Unmark comment
        fireEvent.click(approveButton);

        // Verify Firebase call
        await waitFor(() => {
            expect(mockAddCorrectComment).toHaveBeenCalledWith('test-dbms', 'test-doc-id', 0);
        });

        // Verify UI feedback
        expect(await screen.findByText('Mark as Answer')).toBeInTheDocument();
    });

});
