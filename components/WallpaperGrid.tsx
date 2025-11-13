
import React from 'react';
import type { Wallpaper } from '../types';
import WallpaperCard from './WallpaperCard';

interface WallpaperGridProps {
  wallpapers: Wallpaper[];
  onWallpaperClick: (wallpaper: Wallpaper) => void;
  lastWallpaperRef: (node: HTMLDivElement) => void;
}

const WallpaperGrid: React.FC<WallpaperGridProps> = ({ wallpapers, onWallpaperClick, lastWallpaperRef }) => {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
      {wallpapers.map((wallpaper, index) => {
        if (wallpapers.length === index + 1) {
           return (
             <div ref={lastWallpaperRef} key={wallpaper.id}>
                <WallpaperCard wallpaper={wallpaper} onClick={() => onWallpaperClick(wallpaper)} />
             </div>
           );
        } else {
          return <WallpaperCard key={wallpaper.id} wallpaper={wallpaper} onClick={() => onWallpaperClick(wallpaper)} />;
        }
      })}
    </div>
  );
};

export default WallpaperGrid;
