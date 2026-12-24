import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { Character, CharacterResponse } from '../types/character';
import { getCharacter, getCharacters } from './characterService';

const BASE_URL = 'https://rickandmortyapi.com/api/character';

const mockCharacter: Character = {
  id: 1,
  name: 'Rick Sanchez',
  status: 'Alive',
  species: 'Human',
  gender: 'Male',
  image: 'https://rickandmortyapi.com/api/character/avatar/1.jpeg',
  origin: { name: 'Earth (C-137)' },
  location: { name: 'Citadel of Ricks' },
};

const mockCharactersResponse: CharacterResponse = {
  info: {
    count: 1,
    pages: 1,
    next: null,
    prev: null,
  },
  results: [mockCharacter],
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
  fetchMock = vi.fn();
  vi.stubGlobal('fetch', fetchMock);
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe('getCharacters', () => {
  it('fetches a list of characters', async () => {
    fetchMock.mockResolvedValue(createMockResponse(mockCharactersResponse));
    const result = await getCharacters(1);
    expect(fetchMock).toHaveBeenCalledWith(`${BASE_URL}?page=1`, {
      signal: undefined,
    });
    expect(result).toEqual(mockCharactersResponse);
  });

  it('passes page and name params in URL', async () => {
    fetchMock.mockResolvedValue(createMockResponse(mockCharactersResponse));
    await getCharacters(2, 'Rick');
    expect(fetchMock).toHaveBeenCalledWith(`${BASE_URL}?page=2&name=Rick`, {
      signal: undefined,
    });
  });

  it('trims whitespace from search query', async () => {
    fetchMock.mockResolvedValue(createMockResponse(mockCharactersResponse));
    await getCharacters(1, '   Morty   ');
    expect(fetchMock).toHaveBeenCalledWith(`${BASE_URL}?page=1&name=Morty`, {
      signal: undefined,
    });
  });

  it('omits name param when search is empty or whitespace', async () => {
    fetchMock.mockResolvedValue(createMockResponse(mockCharactersResponse));
    await getCharacters(1, '');
    await getCharacters(1, '   ');
    expect(fetchMock).toHaveBeenNthCalledWith(1, `${BASE_URL}?page=1`, {
      signal: undefined,
    });
    expect(fetchMock).toHaveBeenNthCalledWith(2, `${BASE_URL}?page=1`, {
      signal: undefined,
    });
  });
});

describe('getCharacter', () => {
  it('fetches a single character by ID', async () => {
    fetchMock.mockResolvedValue(createMockResponse(mockCharacter));

    const result = await getCharacter('1');

    expect(fetchMock).toHaveBeenCalledWith(`${BASE_URL}/1`, {
      signal: undefined,
    });
    expect(result).toEqual(mockCharacter);
  });
});

describe('AbortSignal', () => {
  it('passes AbortSignal to fetch', async () => {
    const controller = new AbortController();
    fetchMock
      .mockResolvedValueOnce(createMockResponse(mockCharactersResponse))
      .mockResolvedValueOnce(createMockResponse(mockCharacter));

    await getCharacters(1, '', controller.signal);
    await getCharacter('1', controller.signal);

    expect(fetchMock).toHaveBeenNthCalledWith(1, `${BASE_URL}?page=1`, {
      signal: controller.signal,
    });
    expect(fetchMock).toHaveBeenNthCalledWith(2, `${BASE_URL}/1`, {
      signal: controller.signal,
    });
  });
});

describe('HTTP errors', () => {
  it('throws an error on HTTP error responses', async () => {
    fetchMock
      .mockResolvedValueOnce(createMockResponse(null, false, 404))
      .mockResolvedValueOnce(createMockResponse(null, false, 500));

    await expect(getCharacters(1)).rejects.toThrow('Failed to fetch characters (HTTP 404)');
    await expect(getCharacter('1')).rejects.toThrow('Failed to fetch character (HTTP 500)');
  });
});
