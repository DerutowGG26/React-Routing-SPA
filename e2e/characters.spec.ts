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

    await route.fulfill({
      json: createCharactersResponse([rick, morty], 2, 2),
    });
  });
}

test('pagination changes the URL and displayed characters', async ({ page }) => {
  await mockCharactersApi(page);
  const charactersPage = new CharactersPage(page);

  await charactersPage.goto();
  await expect(page.getByText('Rick Sanchez')).toBeVisible();
  await expect(page.getByText('Morty Smith')).toBeVisible();

  await charactersPage.goToNextPage();
  await expect(page).toHaveURL(/\/React-Routing-SPA\/characters\?page=2$/u);
  await expect(page.getByText('Morty Smith')).toBeVisible();
  await expect(page.getByText('Rick Sanchez')).not.toBeVisible();
});

test('opens and closes character details while preserving the catalog URL', async ({ page }) => {
  await mockCharactersApi(page);
  const charactersPage = new CharactersPage(page);

  await charactersPage.goto();
  await expect(page).toHaveURL(/\/React-Routing-SPA\/characters\?page=1$/u);
  await expect(page.getByText('Rick Sanchez')).toBeVisible();

  await charactersPage.openCharacter('Rick Sanchez');
  await expect(page).toHaveURL(/\/React-Routing-SPA\/characters\/1\?page=1$/u);
  await expect(page.getByRole('heading', { name: 'Rick Sanchez' })).toBeVisible();

  await charactersPage.closeDetails();
  await expect(page).toHaveURL(/\/React-Routing-SPA\/characters\?page=1$/u);
  await expect(page.getByRole('heading', { name: 'Rick Sanchez' })).not.toBeVisible();
  await expect(page.getByText('Rick Sanchez')).toBeVisible();
});

test('searches characters and updates the URL', async ({ page }) => {
  await mockCharactersApi(page);
  const charactersPage = new CharactersPage(page);

  await charactersPage.goto();
  await expect(page).toHaveURL(/\/React-Routing-SPA\/characters\?page=1$/u);
  await expect(page.getByText('Rick Sanchez')).toBeVisible();
  await expect(page.getByText('Morty Smith')).toBeVisible();

  await charactersPage.searchFor('Rick');
  await expect(page).toHaveURL(/\/React-Routing-SPA\/characters\?/u);
  await expect(page).toHaveURL(/page=1/u);
  await expect(page).toHaveURL(/search=Rick/u);
  await expect(page.getByText('Rick Sanchez')).toBeVisible();
  await expect(page.getByText('Morty Smith')).not.toBeVisible();
});

test('shows 404 page for unknown route and returns to catalog', async ({ page }) => {
  await mockCharactersApi(page);

  await page.goto('unknown-route');
  await expect(page.getByRole('heading', { name: '404 - Page Not Found' })).toBeVisible();
  await expect(page.getByText('The page you are looking for does not exist.')).toBeVisible();

  await page.getByRole('link', { name: 'Go to Character Catalog' }).click();
  await expect(page).toHaveURL(/\/React-Routing-SPA\/characters\?page=1$/u);
  await expect(page.getByRole('heading', { name: 'Characters catalog' })).toBeVisible();
});
