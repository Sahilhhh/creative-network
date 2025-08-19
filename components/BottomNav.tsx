import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useFavorites } from '../context/FavoritesContext';
import { HomeIcon, UserGroupIcon, HeartIcon, MenuIcon, HeartIconSolid, VideoCameraIcon } from './icons/Icons';

const BottomNav: React.FC = () => {
  const { isLoggedIn } = useAuth();
  const { favorites } = useFavorites();
  const location = useLocation();

  const isArtistSection = location.pathname.startsWith('/artists') || location.pathname === '/favorites';

  if (isArtistSection) {
    // BNB-22: Artist Directory, Favorites, Menu
    const isArtistsActive = location.pathname.startsWith('/artists');
    const isFavoritesActive = location.pathname === '/favorites';
    
    return (
      <footer className="md:hidden fixed bottom-0 left-0 right-0 bg-[#1a1a1a] p-3 flex justify-around items-center z-50 border-t border-gray-800">
        <Link to="/artists" className={`flex items-center justify-center flex-1 h-12 ${isArtistsActive ? 'text-yellow-500' : 'text-gray-400'}`}>
          <UserGroupIcon />
          {isArtistsActive && <span className="text-sm font-semibold ml-2">Artist Directory</span>}
        </Link>
        <Link to="/favorites" className={`flex items-center justify-center flex-1 h-12 ${isFavoritesActive ? 'text-yellow-500' : 'text-gray-400'}`}>
          {isFavoritesActive || (isLoggedIn && favorites.length > 0) ? 
            <HeartIconSolid className="text-yellow-500" /> : 
            <HeartIcon />
          }
        </Link>
        <Link to="/menu" className="flex items-center justify-center flex-1 h-12 text-gray-400">
          <MenuIcon />
        </Link>
      </footer>
    );
  }

  // Component 2: Home, Movies, Artists, Menu
  const isHomeActive = location.pathname === '/';
  const isMoviesActive = location.pathname === '/movies' || location.pathname.startsWith('/movie');
  const isMenuActive = location.pathname === '/menu';

  return (
    <footer className="md:hidden fixed bottom-0 left-0 right-0 bg-[#1a1a1a] p-3 flex justify-around items-center z-50 border-t border-gray-800">
      <Link to="/" className="flex flex-col items-center justify-center space-y-1 w-1/4 h-12">
        <HomeIcon className={isHomeActive ? 'text-yellow-500' : 'text-gray-400'} />
        {isHomeActive && <span className="text-xs text-yellow-500">Home</span>}
      </Link>
      <Link to="/movies" className="flex flex-col items-center justify-center space-y-1 w-1/4 h-12">
        <VideoCameraIcon className={isMoviesActive ? 'text-yellow-500' : 'text-gray-400'} />
        {isMoviesActive && <span className="text-xs text-yellow-500">Movies</span>}
      </Link>
      <Link to="/artists" className="flex flex-col items-center justify-center space-y-1 w-1/4 h-12 text-gray-400">
        <UserGroupIcon />
      </Link>
      <Link to="/menu" className="flex flex-col items-center justify-center space-y-1 w-1/4 h-12">
        <MenuIcon className={isMenuActive ? 'text-yellow-500' : 'text-gray-400'} />
      </Link>
    </footer>
  );
};

export default BottomNav;