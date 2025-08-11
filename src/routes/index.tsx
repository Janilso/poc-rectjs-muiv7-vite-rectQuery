import React from 'react';
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes as RoutesRouter,
} from 'react-router';
import { routes } from './routes';
import { ROUTES_NAME } from './routesName';

export const AppRoutes: React.FC = () => {
  return (
    <BrowserRouter>
      <RoutesRouter>
        {routes.map(({ path, element }) => (
          <Route key={path} path={path} element={element} />
        ))}
        <Route path="/" element={<Navigate replace to={ROUTES_NAME.HOME} />} />
        <Route
          path="*"
          element={<Navigate replace to={ROUTES_NAME.NOT_FOUND} />}
        />
        s
      </RoutesRouter>
    </BrowserRouter>
  );
};
