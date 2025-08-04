import { createBrowserRouter, Navigate } from 'react-router-dom';
import { Layout } from './Layout';

import { Home } from '../Home';
import { Movies } from '../Movies';
import { MovieDetails } from '../MovieDetails';
import { Cast } from '../Cast';
import { Reviews } from '../Reviews';

export const routing = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: 'movies',
        element: <Movies />,
      },
      {
        path: 'movies/:movieId',
        element: <MovieDetails />,
        children: [
          {
            path: 'cast',
            element: <Cast />,
          },
          {
            path: 'reviews',
            element: <Reviews />,
          },
        ],
      },
      {
        path: '*',
        element: <Navigate to="/" replace />,
      },
    ],
  },
]);
