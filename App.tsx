import React, { useState, useEffect, useCallback, useRef } from 'react';
import type { Wallpaper } from './types';
import { fetchWallpapers, searchWallpapers } from './services/wallpaperService';
import Header from './components/Header';
import WallpaperGrid from './components/WallpaperGrid';
import WallpaperModal from './components/WallpaperModal';
import Spinner from './components/Spinner';
import CategoryTabs from './components/CategoryTabs';

type View = {
  type: 'home' | 'category' | 'search';
  query: string;
};

const App: React.FC = () => {
  const [wallpapers, setWallpapers] = useState<Wallpaper[]>([]);
  const [selectedWallpaper, setSelectedWallpaper] = useState<Wallpaper | null>(null);
  const [page, setPage] = useState<number>(1);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [hasMore, setHasMore] = useState<boolean>(true);
  const [view, setView] = useState<View>({ type: 'home', query: '' });
  const observer = useRef<IntersectionObserver>();

  const resetState = () => {
    setWallpapers([]);
    setPage(1);
    setHasMore(true);
  };

  const loadWallpapers = useCallback(async () => {
    if (isLoading || !hasMore) return;
    setIsLoading(true);
    try {
      let newWallpapers: Wallpaper[] = [];
      if (view.type === 'search' || view.type === 'category') {
        newWallpapers = await searchWallpapers(view.query, page, 20);
      } else {
        newWallpapers = await fetchWallpapers(page, 20);
      }

      if (newWallpapers.length > 0) {
        setWallpapers(prev => (page === 1 ? newWallpapers : [...prev, ...newWallpapers]));
        setPage(prev => prev + 1);
      } else {
        setHasMore(false);
      }
    } catch (error) {
      console.error("Failed to fetch wallpapers:", error);
      setHasMore(false);
    } finally {
      setIsLoading(false);
    }
  }, [page, isLoading, hasMore, view]);

  useEffect(() => {
    // This effect triggers a reload whenever the view changes.
    resetState();
  }, [view]);

  useEffect(() => {
    // This effect loads wallpapers after the state has been reset.
    // We check for wallpapers.length to prevent double-fetching on view change.
    if (wallpapers.length === 0) {
       loadWallpapers();
    }
  }, [wallpapers.length, loadWallpapers]);

  const lastWallpaperElementRef = useCallback((node: HTMLDivElement) => {
    if (isLoading) return;
    if (observer.current) observer.current.disconnect();
    observer.current = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && hasMore) {
        loadWallpapers();
      }
    });
    if (node) observer.current.observe(node);
  }, [isLoading, hasMore, loadWallpapers]);
  
  const handleSelectWallpaper = (wallpaper: Wallpaper) => {
    setSelectedWallpaper(wallpaper);
  };

  const handleCloseModal = () => {
    setSelectedWallpaper(null);
  };

  const handleSearch = (query: string) => {
    if (query.trim() === '') {
        setView({ type: 'home', query: '' });
    } else {
        setView({ type: 'search', query });
    }
  };

  const handleSelectCategory = (category: string | null) => {
    if (category) {
        setView({ type: 'category', query: category });
    } else {
        setView({ type: 'home', query: '' });
    }
  };
  
  const renderTitle = () => {
    switch (view.type) {
      case 'search':
        return <h2 className="text-3xl font-bold mb-6 capitalize text-gray-200">Results for: <span className="text-white">{view.query}</span></h2>;
      case 'category':
        return <h2 className="text-3xl font-bold mb-6 capitalize text-white">{view.query}</h2>;
      default:
        return <h2 className="text-3xl font-bold mb-6 text-white">Discover</h2>;
    }
  };

  return (
    <div className="min-h-screen bg-gray-900">
      <Header onSearch={handleSearch} />
      <main className="container mx-auto px-4 py-8">
        <CategoryTabs 
            selectedCategory={view.type === 'category' ? view.query : null}
            onSelectCategory={handleSelectCategory}
        />
        <div className="mt-8">
            {renderTitle()}
        </div>
        <WallpaperGrid
          wallpapers={wallpapers}
          onWallpaperClick={handleSelectWallpaper}
          lastWallpaperRef={lastWallpaperElementRef}
        />
        <div className="h-20 flex justify-center items-center">
            {isLoading && <Spinner />}
            {!isLoading && !hasMore && wallpapers.length > 0 && <p className="text-gray-500">You've reached the end!</p>}
            {!isLoading && !hasMore && wallpapers.length === 0 && <p className="text-gray-500">No results found. Try a different search.</p>}
        </div>
      </main>
      <WallpaperModal wallpaper={selectedWallpaper} onClose={handleCloseModal} />
    </div>
  );
};

export default App;
