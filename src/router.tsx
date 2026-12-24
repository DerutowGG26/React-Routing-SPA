import { createBrowserRouter, redirect, type LoaderFunctionArgs } from 'react-router';
import { RootLayout } from './layouts/RootLayout';
import { CharactersLayout } from './layouts/CharactersLayout';
import { CharacterDetailsPage } from './pages/CharacterDetailsPage';
import { AboutPage } from './pages/AboutPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { getCharacters, getCharacter } from './services/characterService';
import { RootErrorPage } from './pages/RootErrorPage';

export async function charactersLoader({ request }: LoaderFunctionArgs) {
  const url = new URL(request.url);
  const pageParam = url.searchParams.get('page');

  if (!pageParam) {
    url.searchParams.set('page', '1');
    return redirect(`${url.pathname}?${url.searchParams.toString()}`);
  }

  const page = Number(pageParam);
  if (!Number.isInteger(page) || page < 1) {
    throw new Response('Invalid page number', { status: 400 });
  }

  const search = url.searchParams.get('search') ?? '';
  const data = await getCharacters(page, search, request.signal);
  return data;
}

export async function characterDetailsLoader({ params, request }: LoaderFunctionArgs) {
  const { id } = params;

  if (!id) {
    throw new Response('Character ID is required', { status: 400 });
  }

  const character = await getCharacter(id, request.signal);
  return character;
}

function InitialLoadingFallback() {
  return <output>Loading application...</output>;
}

export const router = createBrowserRouter(
  [
    {
      path: '/',
      element: <RootLayout />,
      errorElement: <RootErrorPage />,
      HydrateFallback: InitialLoadingFallback,
      children: [
        {
          index: true,
          element: null,
          loader: () => redirect('/characters?page=1'),
        },
        {
          path: 'characters',
          element: <CharactersLayout />,
          loader: charactersLoader,
          children: [
            {
              path: ':id',
              element: <CharacterDetailsPage />,
              loader: characterDetailsLoader,
            },
          ],
        },
        {
          path: 'about',
          element: <AboutPage />,
        },
        {
          path: '*',
          element: <NotFoundPage />,
        },
      ],
    },
  ],
  {
    basename: import.meta.env.BASE_URL,
  },
);
