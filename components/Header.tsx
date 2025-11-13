import React from 'react';
import SearchBar from './SearchBar';

interface HeaderProps {
    onSearch: (query: string) => void;
}

const Header: React.FC<HeaderProps> = ({ onSearch }) => {
  return (
    <header className="bg-gray-800/70 backdrop-blur-sm sticky top-0 z-20 shadow-lg">
      <div className="container mx-auto px-4 py-5 flex flex-col sm:flex-row justify-between items-center gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Pixel Perfect Wallpapers
          </h1>
          <p className="text-sm text-gray-400 mt-1">Your daily source of stunning backgrounds</p>
        </div>
        <SearchBar onSearch={onSearch} />
      </div>
    </header>
  );
};

export default Header;
