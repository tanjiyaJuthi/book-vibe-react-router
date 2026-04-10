import { createBrowserRouter } from 'react-router';
import MainLayout from '../layout/MainLayout/MainLayout.jsx';
import Home from '../pages/Home/Home.jsx';
import Books from '../pages/Books/Books.jsx';
import ErrorPage from '../pages/ErrorPage/ErrorPage.jsx';
import BookDetails from '../pages/BookDetails/BookDetails.jsx';

export const router = createBrowserRouter([
    {
        path: '/',
        Component: MainLayout,
        children: [
            {
                index: true,
                Component: Home
            },
            {
                path: '/books',
                Component: Books
            },
            {
                path: '/books/:bookId',
                loader: async() =>
                    await fetch('/booksData.json'),
                Component: BookDetails
            }
        ]
    },
    {
        path: '*',
        Component: ErrorPage
    }
]);
