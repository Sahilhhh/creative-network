import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import { useAuth } from '../context/AuthContext';
import { UserIcon } from '../components/icons/Icons';

const MenuPage: React.FC = () => {
  const { isLoggedIn, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <Layout>
      <div className="p-4 bg-black min-h-screen text-lg">
        {!isLoggedIn && (
          <div className="mb-8">
            <Link to="/login">
              <button className="w-full bg-yellow-500 text-black font-bold py-3 rounded-md mb-3">Login</button>
            </Link>
            <Link to="/signup">
              <button className="w-full border border-yellow-500 text-yellow-500 font-bold py-3 rounded-md">Sign Up</button>
            </Link>
          </div>
        )}
        
        <nav className="flex flex-col space-y-1">
          {isLoggedIn && (
            <Link to="#" className="flex items-center space-x-3 p-3 rounded-md hover:bg-gray-800">
              <UserIcon />
              <span>Home of the Profile</span>
            </Link>
          )}
          <Link to="/artists" className="p-3 rounded-md hover:bg-gray-800">Artist Directory</Link>
          <Link to="#" className="p-3 rounded-md hover:bg-gray-800">Downloads</Link>
          <Link to="/subscriptions" className="p-3 rounded-md hover:bg-gray-800">My Subscriptions Plan</Link>
          <Link to="#" className="p-3 rounded-md hover:bg-gray-800">Contact Us</Link>
        </nav>
        
        {isLoggedIn && (
          <div className="mt-8">
            <button onClick={handleLogout} className="w-full text-left p-3 rounded-md hover:bg-gray-800 text-red-500">
              Logout
            </button>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default MenuPage;