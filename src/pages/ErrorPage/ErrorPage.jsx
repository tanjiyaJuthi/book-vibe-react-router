import React from 'react';
import { Link } from 'react-router';

const ErrorPage = () => {
    return (
        <div className="min-h-screen flex items-center justify-center bg-base-200 px-4">
            <div className="text-center max-w-md">
                <h1 className="text-7xl font-extrabold text-success">404</h1>
                <h2 className="text-2xl md:text-3xl font-bold mt-4">
                Page Not Found
                </h2>
                <p className="mt-2 text-base-content/70">
                Oops! The page you're looking for doesn't exist or has been moved.
                </p>

                <div className="mt-6">
                    <Link to="/" className="btn btn-success font-normal text-[18px] text-white">
                        Go Back Home
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default ErrorPage;