import React from 'react';
import type { Wallpaper } from '../types';

interface WallpaperCardProps {
  wallpaper: Wallpaper;
  onClick: () => void;
}

const WallpaperCard: React.FC<WallpaperCardProps> = ({ wallpaper, onClick }) => {
  return (
    <div 
      className="group aspect-w-9 aspect-h-16 bg-gray-700 rounded-lg overflow-hidden cursor-pointer transform transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:z-10 relative"
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onClick()}
      aria-label={`View wallpaper by ${wallpaper.user.name}`}
    >
      <img
        src={wallpaper.urls.regular}
        alt={wallpaper.alt_description || `Wallpaper by ${wallpaper.user.name}`}
        className="w-full h-full object-cover transition-opacity duration-300 group-hover:opacity-80"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3">
        <p className="text-white text-sm font-medium truncate">{wallpaper.user.name}</p>
      </div>
    </div>
  );
};

export default WallpaperCard;
