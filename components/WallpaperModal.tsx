import React, { useEffect } from 'react';
import type { Wallpaper } from '../types';

interface WallpaperModalProps {
  wallpaper: Wallpaper | null;
  onClose: () => void;
}

const DownloadIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
    </svg>
);

const CloseIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
    </svg>
);


const WallpaperModal: React.FC<WallpaperModalProps> = ({ wallpaper, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  if (!wallpaper) {
    return null;
  }
  
  const previewUrl = wallpaper.urls.regular;
  const downloadUrl = wallpaper.urls.full;

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-80 flex justify-center items-center z-50 p-4 transition-opacity duration-300 animate-fade-in"
      style={{'--animate-duration': '0.3s'} as React.CSSProperties}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="wallpaper-modal-title"
    >
      <div 
        className="relative bg-gray-800 rounded-lg shadow-2xl max-w-4xl w-full max-h-[90vh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div id="wallpaper-modal-title" className="p-4 flex justify-between items-center border-b border-gray-700">
            <p className="text-gray-300 text-sm">by <span className="font-semibold text-white">{wallpaper.user.name}</span></p>
            <div className="flex items-center space-x-4">
                 <a
                    href={downloadUrl}
                    download={`wallpaper_${wallpaper.id}.jpg`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-md hover:bg-indigo-700 transition-colors duration-200"
                >
                    <DownloadIcon/>
                    Download Full
                </a>
                <button
                    onClick={onClose}
                    className="text-gray-400 hover:text-white transition-colors duration-200"
                    aria-label="Close modal"
                >
                    <CloseIcon />
                </button>
            </div>
        </div>

        <div className="flex-grow flex justify-center items-center overflow-auto p-4 bg-gray-900/50">
             <img
                src={previewUrl}
                alt={wallpaper.alt_description || `Full-size wallpaper by ${wallpaper.user.name}`}
                className="max-w-full max-h-full h-auto w-auto object-contain rounded-md"
            />
        </div>
      </div>
    </div>
  );
};

export default WallpaperModal;
