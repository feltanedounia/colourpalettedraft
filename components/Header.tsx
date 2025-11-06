import React from 'react';

interface HeaderProps {
    currentView: 'analysis' | 'community';
    onNavigate: (view: 'analysis' | 'community') => void;
}

const NavButton: React.FC<{
  onClick: () => void;
  isActive: boolean;
  children: React.ReactNode;
}> = ({ onClick, isActive, children }) => {
  const baseClasses = "px-4 py-2 text-sm font-semibold rounded-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-rose-400";
  const activeClasses = "bg-rose-500 text-white shadow-md";
  const inactiveClasses = "text-stone-600 hover:bg-stone-200";

  return (
    <button onClick={onClick} className={`${baseClasses} ${isActive ? activeClasses : inactiveClasses}`}>
      {children}
    </button>
  );
};


export const Header: React.FC<HeaderProps> = ({ currentView, onNavigate }) => {
  return (
    <header className="text-center">
        <div className="flex justify-center gap-4 mb-6">
            <NavButton isActive={currentView === 'analysis'} onClick={() => onNavigate('analysis')}>
                Palette Analysis
            </NavButton>
            <NavButton isActive={currentView === 'community'} onClick={() => onNavigate('community')}>
                Community
            </NavButton>
        </div>
      <h1 className="text-4xl sm:text-5xl font-bold text-stone-800 tracking-tight">
        AI Color Palette Service
      </h1>
      <p className="mt-2 text-lg text-stone-600">
        {currentView === 'analysis' ? 'Discover the colors that make you shine.' : 'Share your journey and find inspiration.'}
      </p>
    </header>
  );
};
