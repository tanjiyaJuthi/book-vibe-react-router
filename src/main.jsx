import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import {RouterProvider } from 'react-router';
import {router} from './routes/Routes.jsx';
import BookContextProvider from './context/BookContextProvider/BookContextProvider.jsx';
import { ToastContainer } from 'react-toastify';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BookContextProvider>
      <RouterProvider router={router}  />
      <ToastContainer />
    </BookContextProvider>
  </StrictMode>,
)
