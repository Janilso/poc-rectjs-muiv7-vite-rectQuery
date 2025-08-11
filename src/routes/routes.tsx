import Home from '@pages/Home';
import NotFound from '@pages/NotFound';
import type { Route } from './types';
import { ROUTES_NAME } from './routesName';
import Details from '@pages/Details';

export const routes: Route[] = [
  { path: ROUTES_NAME.HOME, element: <Home /> },
  {
    path: ROUTES_NAME.DETALHES,
    element: <Details />,
  },
  {
    path: ROUTES_NAME.NOT_FOUND,
    element: <NotFound />,
  },
];
