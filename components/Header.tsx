import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { SearchIcon, UserIcon } from './icons/Icons';

const Header: React.FC = () => {
  const { isLoggedIn } = useAuth();
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Home' },
    { path: '/movies', label: 'Movies & Shows' },
    { path: '/artists', label: 'Artist Directory' },
    { path: '/favorites', label: 'Favorites' },
    { path: '/subscriptions', label: 'Subscriptions' },
  ];

  return (
    <header className="hidden md:flex fixed top-0 left-0 right-0 bg-black bg-opacity-80 backdrop-blur-sm p-4 items-center justify-between z-50">
      <div className="flex items-center space-x-8">
        <Link to="/" className="text-2xl font-bold text-yellow-500 uppercase">tcn</Link>
        <nav className="flex space-x-6 items-center text-gray-300">
           {navItems.map(item => {
              const isActive = location.pathname === item.path || (item.path !== '/' && location.pathname.startsWith(item.path));
              return (
                <Link 
                    key={item.label}
                    to={item.path} 
                    className={
                        isActive 
                        ? 'bg-yellow-500 text-black px-3 py-1 rounded-md text-sm font-semibold' 
                        : 'hover:text-white text-sm'
                    }
                >
                    {item.label}
                </Link>
              );
          })}
        </nav>
      </div>
      <div className="flex items-center space-x-6">
        <button className="text-gray-300 hover:text-white"><SearchIcon /></button>
        {isLoggedIn ? (
          <button className="text-gray-300 hover:text-white"><UserIcon /></button>
        ) : (
          <Link to="/login" className="bg-yellow-500 text-black px-4 py-2 rounded-md text-sm font-semibold hover:bg-yellow-400">
            Login
          </Link>
        )}
      </div>
    </header>
  );
};

export default Header;