/**
 * ChatWindow component tests (Vitest + React Testing Library).
 * Covers: input/send button render, prompt updates on type, empty-message
 * prevention, POST to /api/chat on send, model selector and dropdown,
 * hamburger menu, and API error handling (alert on failure).
 */
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ChatWindow from '../ChatWindow';
import { MyContext } from '../MyContext';

const mockContextValue = {
  prompt: '',
  setPrompt: vi.fn(),
  reply: null,
  setReply: vi.fn(),
  currentThreadId: 'test-thread-123',
  previousChats: [],
  setPreviousChats: vi.fn(),
  setNewChat: vi.fn(),
  selectedModel: 'gpt-4o-mini',
  setSelectedModel: vi.fn(),
  isSidebarOpen: false,
  setIsSidebarOpen: vi.fn(),
};

describe('ChatWindow Component', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    global.fetch = vi.fn();
  });

  it('renders input box and send button', () => {
    render(
      <MyContext.Provider value={mockContextValue}>
        <ChatWindow />
      </MyContext.Provider>
    );
    
    expect(screen.getByPlaceholderText('Ask anything')).toBeInTheDocument();
    expect(document.querySelector('#submit')).toBeInTheDocument();
  });

  it('updates prompt when user types', async () => {
    const user = userEvent.setup();
    render(
      <MyContext.Provider value={mockContextValue}>
        <ChatWindow />
      </MyContext.Provider>
    );
    
    const input = screen.getByPlaceholderText('Ask anything');
    await user.type(input, 'Hello AI');
    
    expect(mockContextValue.setPrompt).toHaveBeenCalled();
  });

  it('prevents sending empty messages', async () => {
    const user = userEvent.setup();
    render(
      <MyContext.Provider value={mockContextValue}>
        <ChatWindow />
      </MyContext.Provider>
    );
    
    const submitButton = document.querySelector('#submit');
    await user.click(submitButton);
    
    // Fetch should not be called for empty message
    expect(global.fetch).not.toHaveBeenCalled();
  });

  it('sends message when send button is clicked', async () => {
    const user = userEvent.setup();
    const contextWithPrompt = { ...mockContextValue, prompt: 'Test message' };
    
    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ reply: 'AI response' })
    });
    
    render(
      <MyContext.Provider value={contextWithPrompt}>
        <ChatWindow />
      </MyContext.Provider>
    );
    
    const submitButton = document.querySelector('#submit');
    await user.click(submitButton);
    
    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalledWith(
        'http://localhost:8080/api/chat',
        expect.objectContaining({
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
        })
      );
    });
  });

  it('displays model selector', () => {
    render(
      <MyContext.Provider value={mockContextValue}>
        <ChatWindow />
      </MyContext.Provider>
    );
    
    expect(screen.getByText(/GPT-4o Mini/i)).toBeInTheDocument();
  });

  it('opens model dropdown when clicked', async () => {
    const user = userEvent.setup();
    render(
      <MyContext.Provider value={mockContextValue}>
        <ChatWindow />
      </MyContext.Provider>
    );
    
    const modelSelector = screen.getByText(/GPT-4o Mini/i);
    await user.click(modelSelector);
    
    await waitFor(() => {
      expect(document.querySelector('.model-dropdown')).toBeInTheDocument();
    });
  });

  it('changes model when different option selected', async () => {
    const user = userEvent.setup();
    render(
      <MyContext.Provider value={mockContextValue}>
        <ChatWindow />
      </MyContext.Provider>
    );
    
    const modelSelector = screen.getByText(/GPT-4o Mini/i);
    await user.click(modelSelector);
    
    const gpt4Option = screen.getByText('GPT-4o');
    await user.click(gpt4Option);
    
    expect(mockContextValue.setSelectedModel).toHaveBeenCalledWith('gpt-4o');
  });

  it('displays hamburger menu on mobile', () => {
    render(
      <MyContext.Provider value={mockContextValue}>
        <ChatWindow />
      </MyContext.Provider>
    );
    
    expect(document.querySelector('.hamburger-menu')).toBeInTheDocument();
  });

  it('handles API error gracefully', async () => {
    const user = userEvent.setup();
    const contextWithPrompt = { ...mockContextValue, prompt: 'Test message' };
    
    global.alert = vi.fn();
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    
    global.fetch.mockRejectedValueOnce(new Error('Network error'));
    
    render(
      <MyContext.Provider value={contextWithPrompt}>
        <ChatWindow />
      </MyContext.Provider>
    );
    
    const submitButton = document.querySelector('#submit');
    await user.click(submitButton);
    
    await waitFor(() => {
      expect(global.alert).toHaveBeenCalledWith(
        'Failed to send message. Please check your connection.'
      );
    });
    consoleSpy.mockRestore();
  });
});
