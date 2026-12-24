import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { App } from './App';
import { router } from './router';
import type { Character, CharacterResponse } from './types/character';

const mockCharacters: Character[] = [
  {
    id: 1,
    name: 'Rick Sanchez',
    status: 'Alive',
    species: 'Human',
    gender: 'Male',
    image: 'https://rickandmortyapi.com/api/character/avatar/1.jpeg',
    origin: { name: 'Earth (C-137)' },
    location: { name: 'Citadel of Ricks' },
  },
  {
    id: 2,
    name: 'Morty Smith',
    status: 'Alive',
    species: 'Human',
    gender: 'Male',
    image: 'https://rickandmortyapi.com/api/character/avatar/2.jpeg',
    origin: { name: 'unknown' },
    location: { name: 'Citadel of Ricks' },
  },
];

const mockCharactersResponse: CharacterResponse = {
  info: {
    count: 2,
    pages: 1,
    next: null,
    prev: null,
  },
  results: mockCharacters,
};

function createMockResponse(data: unknown, ok = true, status = 200) {
  return {
    ok,
    status,
    json: vi.fn().mockResolvedValue(data),
  };
}

let fetchMock: ReturnType<typeof vi.fn>;

beforeEach(() => {
  fetchMock = vi.fn().mockImplementation((input: string | URL | Request) => {
    const url = input instanceof Request ? input.url : String(input);

    if (/\/character\/1(?:\?|$)/u.test(url)) {
      return Promise.resolve(createMockResponse(mockCharacters[0]));
    }

    return Promise.resolve(createMockResponse(mockCharactersResponse));
  });

  vi.stubGlobal('fetch', fetchMock);
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

it('renders character catalog from mocked API', async () => {
  await router.navigate('/');
  render(<App />);

  expect(await screen.findByText('Rick Sanchez')).toBeInTheDocument();
  expect(screen.getByText('Morty Smith')).toBeInTheDocument();
  expect(fetchMock).toHaveBeenCalled();
});

it('opens and closes character details preserving search params', async () => {
  await router.navigate('/characters?page=1&search=rick');
  render(<App />);

  const rickLink = await screen.findByRole('link', {
    name: /Rick Sanchez/iu,
  });

  fireEvent.click(rickLink);

  expect(await screen.findByText('Status: Alive')).toBeInTheDocument();
  expect(rickLink).toHaveAttribute('aria-current', 'page');

  expect(window.location.pathname).toBe('/React-Routing-SPA/characters/1');
  expect(window.location.search).toBe('?page=1&search=rick');

  fireEvent.click(screen.getByRole('link', { name: 'Close' }));

  await waitFor(() => {
    expect(screen.queryByRole('link', { name: 'Close' })).not.toBeInTheDocument();
  });

  expect(window.location.pathname).toBe('/React-Routing-SPA/characters');
  expect(window.location.search).toBe('?page=1&search=rick');
});
