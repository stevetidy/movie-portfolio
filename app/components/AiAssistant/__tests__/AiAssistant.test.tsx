import { fireEvent, render, screen } from '@testing-library/react';
import AiAssistant from '../AiAssistant';

jest.mock('@ai-sdk/react', () => ({
  useChat: () => ({
    messages: [],
    sendMessage: jest.fn(),
    status: 'error',
    error: new Error('Request failed'),
  }),
}));

jest.mock('react-markdown', () => ({
  __esModule: true,
  default: ({ children }: { children: string }) => children,
}));

describe('AiAssistant', () => {
  it('shows an accessible message when the concierge request fails', () => {
    render(<AiAssistant />);
    fireEvent.click(screen.getByRole('button', { name: 'Toggle AI Movie Concierge' }));

    expect(screen.getByRole('alert')).toHaveTextContent(
      "The concierge couldn't connect. Please try again.",
    );
  });
});
