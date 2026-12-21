import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';
import type { Character, CharacterResponse } from '../src/types/character';
import { CharactersPage } from './pages/CharactersPage';

const rick: Character = {
  id: 1,
  name: 'Rick Sanchez',
  status: 'Alive',
  species: 'Human',
  gender: 'Male',
  image: 'https://example.com/rick.png',
  origin: {
    name: 'Earth (C-137)',
  },
  location: {
    name: 'Citadel of Ricks',
  },
};

const morty: Character = {
  id: 2,
  name: 'Morty Smith',
  status: 'Alive',
  species: 'Human',
  gender: 'Male',
  image: 'https://example.com/morty.png',
  origin: {
    name: 'Earth (C-137)',
  },
  location: {
    name: 'Citadel of Ricks',
  },
};

function createCharactersResponse(
  results: Character[],
  count: number,
  pages: number,
): CharacterResponse {
  return {
    info: {
      count,
      pages,
      next: null,
      prev: null,
    },
    results,
  };
}

async function mockCharactersApi(page: Page) {
  await page.route('**/api/character**', async (route) => {
    const url = new URL(route.request().url());

    if (url.pathname === '/api/character/1') {
      await route.fulfill({ json: rick });
      return;
    }

    const pageParam = url.searchParams.get('page');
    const name = url.searchParams.get('name');

    if (name === 'Rick') {
      await route.fulfill({ json: createCharactersResponse([rick], 1, 1) });
      return;
    }

    if (pageParam === '2') {
      await route.fulfill({ json: createCharactersResponse([morty], 2, 2) });
      return;
    }

    await route.fulfill({ json: createCharactersResponse([rick], 2, 2) });
  });
}

test('pagination changes the URL and displayed characters', async ({ page }) => {
  await mockCharactersApi(page);
  const charactersPage = new CharactersPage(page);

  await charactersPage.goto();
  await expect(page.getByText('Rick Sanchez')).toBeVisible();

  await charactersPage.goToNextPage();
  await expect(page).toHaveURL(/page=2/u);
  await expect(page.getByText('Morty Smith')).toBeVisible();
  await expect(page.getByText('Rick Sanchez')).not.toBeVisible();
});
