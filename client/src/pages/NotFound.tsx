import React from 'react';
import { Link } from 'wouter';
import Button from '../components/Button';

const NotFound: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-black text-white px-4">
      <h1 className="text-6xl md:text-8xl font-black text-primary mb-4">404</h1>
      <h2 className="text-2xl md:text-4xl font-bold mb-8 text-center">Page Not Found</h2>
      <p className="text-gray-400 text-lg mb-8 text-center max-w-md">
        The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
      </p>
      <Link href="/">
        <Button variant="primary" className="px-8 py-3">
          Return Home
        </Button>
      </Link>
    </div>
  );
};

export default NotFound;
