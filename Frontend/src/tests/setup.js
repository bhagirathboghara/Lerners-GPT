/**
 * Vitest setup for Frontend tests.
 * - Cleans up DOM after each test (React Testing Library).
 * - Mocks global fetch with a default ok/json response so tests don't hit real APIs.
 * - Restores mocks after each test so one test doesn't affect another.
 */
import { expect, afterEach, beforeEach, vi } from 'vitest';
import { cleanup } from '@testing-library/react';
import '@testing-library/jest-dom';

// Cleanup after each test
afterEach(() => {
  cleanup();
});

// Mock fetch globally with default successful response
beforeEach(() => {
  global.fetch = vi.fn(() =>
    Promise.resolve({
      ok: true,
      json: () => Promise.resolve([]),
    })
  );
});

afterEach(() => {
  vi.restoreAllMocks();
});
