import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import ErrorElement from './components/ErrorElement.jsx';
import ThemeProvider from './components/ThemeProvider.jsx';
import Home from './pages/Home.jsx';
import Squad from './pages/Squad.jsx';
import PreviousMatches from './pages/PreviousMatches.jsx';
import NextMatches from './pages/NextMatches.jsx';
import './index.css';

// Każda zakładka jest osobną stroną, jak w przykładzie z lekcji.
const router = createBrowserRouter([{
  path: '/',
  element: <Layout />,
  errorElement: <ErrorElement />,
  children: [
    { index: true, element: <Home /> },
    { path: 'sklad', element: <Squad /> },
    { path: 'poprzednie', element: <PreviousMatches /> },
    { path: 'nastepne', element: <NextMatches /> }
  ]
}]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider>
      <RouterProvider router={router} />
    </ThemeProvider>
  </StrictMode>
);
