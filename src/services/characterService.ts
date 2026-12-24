import type { Character, CharacterResponse } from '../types/character';

const BASE_URL = 'https://rickandmortyapi.com/api/character';

export async function getCharacters(
  page: number,
  search = '',
  signal?: AbortSignal,
): Promise<CharacterResponse> {
  const params = new URLSearchParams({
    page: String(page),
  });

  const trimmedSearch = search.trim();
  if (trimmedSearch) {
    params.set('name', trimmedSearch);
  }
  const response = await fetch(`${BASE_URL}?${params.toString()}`, { signal });
  if (!response.ok) {
    throw new Error(`Failed to fetch characters (HTTP ${response.status})`);
  }

  return (await response.json()) as CharacterResponse;
}

export async function getCharacter(id: string, signal?: AbortSignal): Promise<Character> {
  const response = await fetch(`${BASE_URL}/${id}`, { signal });
  if (!response.ok) {
    throw new Error(`Failed to fetch character (HTTP ${response.status})`);
  }

  return (await response.json()) as Character;
}
