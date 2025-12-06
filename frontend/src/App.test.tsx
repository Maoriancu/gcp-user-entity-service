import { describe, it, expect, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import App from './App';
import * as api from './services/api';

vi.mock('./services/api');

describe('App', () => {
  it('renders the header', () => {
    vi.spyOn(api, 'fetchEntities').mockResolvedValue([]);
    render(<App />);
    expect(screen.getByText('User Entity Service')).toBeInTheDocument();
  });

  it('loads and displays entities', async () => {
    const mockEntities = [
      {
        id: '1',
        firstName: 'John',
        lastName: 'Doe',
        email: 'john@example.com',
        phone: '123-456-7890',
        address: '123 Main St',
        createdAt: new Date().toISOString(),
      },
    ];
    vi.spyOn(api, 'fetchEntities').mockResolvedValue(mockEntities);
    render(<App />);
    await waitFor(() => {
      expect(screen.getByText('John')).toBeInTheDocument();
    });
  });
});

