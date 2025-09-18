
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="w-full max-w-6xl text-center animate-text-focus-in">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-brand-primary via-brand-secondary to-brand-light">
          AI Photo & Video Enhancer
        </h1>
        <p className="mt-4 text-lg sm:text-xl text-gray-300">
            Transform your photos into professional headshots and stunning videos.
        </p>
    </header>
  );
};

export default Header;
