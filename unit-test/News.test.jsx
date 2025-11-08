jest.mock('@/components/NewsCard', () => {
    const NewsCardMock = () => <div data-testid="news-card"/>;
    return NewsCardMock;
});
jest.mock('@/components/NewsSkeletonCard', () => {
    const SkeletonMock = () => <div data-testid="skeleton-card"/>;
    return SkeletonMock;
});
jest.mock('@/components/ErrorMessage', () => {
    const ErrorMock = ({message}) => <div data-testid="error-msg">{message}</div>;
    return ErrorMock;
});

import {render, screen, waitFor} from '@testing-library/react';
import Home from '../app/page';

describe('Home Page', () => {
    beforeEach(() => {
        jest.restoreAllMocks();
    });

    it('shows loading skeletons initially', () => {
        render(<Home/>);
        expect(screen.getAllByTestId('skeleton-card').length).toBe(4);
    });

    it('shows error message when fetch fails', async () => {
        jest.spyOn(global, 'fetch').mockResolvedValue({
            json: async () => ({success: false, message: 'Fetch error'}),
        });

        render(<Home/>);

        await waitFor(() => {
            expect(screen.getByTestId('error-msg')).toHaveTextContent('Fetch error');
        });
    });

    it('renders news cards when fetch succeeds', async () => {
        jest.spyOn(global, 'fetch').mockResolvedValue({
            json: async () => ({
                success: true, data: [{headline: 'Test News', image: '/test.jpg', url: '#', datetime: 1690000000},],
            }),
        });

        render(<Home/>);

        await waitFor(() => {
            expect(screen.getAllByTestId('news-card').length).toBe(1);
        });
    });
});
