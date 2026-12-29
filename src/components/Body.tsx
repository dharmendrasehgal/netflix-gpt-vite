import { createBrowserRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom';
import Login from "./Login"
import Browse from './Browse';

const Body = () => {
    const router = createBrowserRouter([
        {
            path: '/',
            Component: Login
        },
        {
            path: '/browse',
            Component: Browse
        }
    ]);
  return (
    <RouterProvider router={router} />
  )
}

export default Body