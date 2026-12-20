import { createBrowserRouter, redirect } from 'react-router';
import { RootLayout } from './layouts/RootLayout';
import { CharactersLayout } from './layouts/CharactersLayout';
import { CharacterDetailsPage } from './pages/CharacterDetailsPage';
import { AboutPage } from './pages/AboutPage';
import { NotFoundPage } from './pages/NotFoundPage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      {
        index: true,
        loader: () => redirect('/characters?page=1'),
      },
      {
        path: 'characters',
        element: <CharactersLayout />,
        children: [
          {
            path: ':id',
            element: <CharacterDetailsPage />,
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
]);
