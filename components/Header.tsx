
import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="text-center">
      <h1 className="text-4xl sm:text-5xl font-bold text-stone-800 tracking-tight">
        AI Color Palette Service
      </h1>
      <p className="mt-2 text-lg text-stone-600">
        Discover the colors that make you shine.
      </p>
    </header>
  );
};
