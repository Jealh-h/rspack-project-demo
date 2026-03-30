import { createHashRouter, Link } from 'react-router-dom';
import App from './components/ContextError';
// import * as React from 'react';
import ThreePage from './components/threejs';
import Shadcn from './pages/shadcn';
import { Stock } from './pages/stock';
import Tour from './components/Tour';
import NewPage from './pages/newpage';

const router = createHashRouter([
  {
    path: '/',
    element: <App />,
  },
  {
    path: 'three',
    element: <ThreePage />,
  },
  {
    path: 'shadcn',
    element: <Shadcn />,
  },
  {
    path: 'stock',
    element: <Stock />,
  },
  {
    path: 'tour',
    element: <Tour />,
  },
  {
    path: 'new-page',
    element: <NewPage />,
  },
]);

console.log('router', router);

const RouterNav = () => {
  const routes = router.routes;
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 10,
        padding: 20,
        border: '1px solid #ccc',
        borderRadius: 10,
      }}
    >
      路由列表：
      {routes.map((route) => (
        <div key={route.path}>
          <Link to={route.path!}>{route.path}</Link>
        </div>
      ))}
    </div>
  );
};

export { RouterNav };

export default router;
