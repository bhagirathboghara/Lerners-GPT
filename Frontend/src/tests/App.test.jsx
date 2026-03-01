/**
 * App component tests (Vitest + React Testing Library).
 * Verifies: app mounts, Sidebar and ChatWindow render, and context
 * (new chat button, input) is available to children.
 */
import { describe, it, expect } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import App from '../App';

describe('App Component', () => {
  it('renders without crashing', async () => {
    render(<App />);
    await waitFor(() => expect(document.querySelector('.app')).toBeInTheDocument());
  });

  it('renders Sidebar and ChatWindow components', async () => {
    render(<App />);
    await waitFor(() => {
      expect(document.querySelector('.sidebar')).toBeInTheDocument();
      expect(document.querySelector('.chat-window')).toBeInTheDocument();
    });
  });

  it('provides context to child components', async () => {
    render(<App />);
    await waitFor(() => {
      expect(document.querySelector('.new-chat-button')).toBeInTheDocument();
      expect(document.querySelector('.inputBox')).toBeInTheDocument();
    });
  });
});
