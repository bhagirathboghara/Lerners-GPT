/**
 * Sidebar component tests (Vitest + React Testing Library).
 * Covers: new chat button, thread list from context, active thread highlight,
 * new chat creation (context updates), loading thread messages on click,
 * delete icon on hover, DELETE thread API call, empty state, and open/close.
 */
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Sidebar from '../Sidebar';
import { MyContext } from '../MyContext';

const mockContextValue = {
  allThreads: [
    { threadId: 'thread-1', title: 'First conversation' },
    { threadId: 'thread-2', title: 'Second conversation' },
  ],
  setAllThreads: vi.fn(),
  currentThreadId: 'thread-1',
  setCurrentThreadId: vi.fn(),
  setPreviousChats: vi.fn(),
  setNewChat: vi.fn(),
  setReply: vi.fn(),
  setPrompt: vi.fn(),
  isSidebarOpen: false,
  setIsSidebarOpen: vi.fn(),
};

const defaultFetchMock = () =>
  Promise.resolve({ ok: true, json: () => Promise.resolve([]) });

describe('Sidebar Component', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    global.fetch = vi.fn(defaultFetchMock);
  });

  it('renders sidebar with new chat button', () => {
    render(
      <MyContext.Provider value={mockContextValue}>
        <Sidebar />
      </MyContext.Provider>
    );
    
    expect(document.querySelector('.new-chat-button')).toBeInTheDocument();
  });

  it('displays thread titles from context', () => {
    render(
      <MyContext.Provider value={mockContextValue}>
        <Sidebar />
      </MyContext.Provider>
    );
    
    expect(screen.getByText('First conversation')).toBeInTheDocument();
    expect(screen.getByText('Second conversation')).toBeInTheDocument();
  });

  it('highlights active thread', () => {
    render(
      <MyContext.Provider value={mockContextValue}>
        <Sidebar />
      </MyContext.Provider>
    );
    
    const activeThread = screen.getByText('First conversation').closest('li');
    expect(activeThread).toHaveClass('active');
  });

  it('creates new chat when button clicked', async () => {
    const user = userEvent.setup();
    
    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => []
    });
    
    render(
      <MyContext.Provider value={mockContextValue}>
        <Sidebar />
      </MyContext.Provider>
    );
    
    const newChatButton = document.querySelector('.new-chat-button');
    await user.click(newChatButton);
    
    expect(mockContextValue.setCurrentThreadId).toHaveBeenCalled();
    expect(mockContextValue.setPreviousChats).toHaveBeenCalledWith([]);
    expect(mockContextValue.setNewChat).toHaveBeenCalledWith(true);
    expect(mockContextValue.setReply).toHaveBeenCalledWith(null);
    expect(mockContextValue.setPrompt).toHaveBeenCalledWith('');
  });

  it('loads thread messages when thread clicked', async () => {
    const user = userEvent.setup();
    const mockMessages = [
      { role: 'user', content: 'Hello' },
      { role: 'assistant', content: 'Hi there!' }
    ];
    
    // Mock fetch for initial getThreads call
    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => []
    });
    
    // Mock fetch for thread click
    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => mockMessages
    });
    
    render(
      <MyContext.Provider value={mockContextValue}>
        <Sidebar />
      </MyContext.Provider>
    );
    
    const threadItem = screen.getByText('Second conversation');
    await user.click(threadItem);
    
    await waitFor(() => {
      expect(mockContextValue.setPreviousChats).toHaveBeenCalledWith(mockMessages);
    }, { timeout: 3000 });
    
    expect(mockContextValue.setCurrentThreadId).toHaveBeenCalledWith('thread-2');
    expect(mockContextValue.setIsSidebarOpen).toHaveBeenCalledWith(false);
  });

  it('shows delete icon on thread hover', async () => {
    const user = userEvent.setup();
    render(
      <MyContext.Provider value={mockContextValue}>
        <Sidebar />
      </MyContext.Provider>
    );
    
    const threadItem = screen.getByText('First conversation').closest('li');
    await user.hover(threadItem);
    
    const deleteIcon = threadItem.querySelector('.delete-icon');
    expect(deleteIcon).toBeInTheDocument();
  });

  it('deletes thread when delete icon clicked', async () => {
    const user = userEvent.setup();
    // First call: getThreads (GET) returns array; second: DELETE returns ok
    global.fetch
      .mockResolvedValueOnce({ ok: true, json: async () => [] })
      .mockResolvedValueOnce({ ok: true });
    
    render(
      <MyContext.Provider value={mockContextValue}>
        <Sidebar />
      </MyContext.Provider>
    );
    
    const threadItem = screen.getByText('Second conversation').closest('li');
    const deleteIcon = threadItem.querySelector('.delete-icon');
    
    await user.click(deleteIcon);
    
    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalledWith(
        'http://localhost:8080/api/threads/thread-2',
        { method: 'DELETE' }
      );
    });
  });

  it('displays no chat history message when threads empty', () => {
    const emptyContext = { ...mockContextValue, allThreads: [] };
    
    render(
      <MyContext.Provider value={emptyContext}>
        <Sidebar />
      </MyContext.Provider>
    );
    
    expect(screen.getByText('No chat history')).toBeInTheDocument();
  });

  it('applies open class when sidebar is open', () => {
    const openContext = { ...mockContextValue, isSidebarOpen: true };
    
    render(
      <MyContext.Provider value={openContext}>
        <Sidebar />
      </MyContext.Provider>
    );
    
    expect(document.querySelector('.sidebar')).toHaveClass('open');
  });
});
