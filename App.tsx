import React from 'react';
import { HashRouter, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { FavoritesProvider } from './context/FavoritesContext';

import HomePage from './pages/HomePage';
import ArtistDirectoryPage from './pages/ArtistDirectoryPage';
import ArtistDetailPage from './pages/ArtistDetailPage';
import FavoritesPage from './pages/FavoritesPage';
import SignUpPage from './pages/SignUpPage';
import LoginPage from './pages/LoginPage';
import MenuPage from './pages/MenuPage';
import MovieDetailPage from './pages/MovieDetailPage';
import MoviesPage from './pages/MoviesPage';
import SubscriptionsPage from './pages/SubscriptionsPage';

function App() {
  return (
    <AuthProvider>
      <FavoritesProvider>
        <HashRouter>
          <div className="bg-black min-h-screen text-gray-200 font-sans">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/movies" element={<MoviesPage />} />
              <Route path="/artists" element={<ArtistDirectoryPage />} />
              <Route path="/artists/:id" element={<ArtistDetailPage />} />
              <Route path="/favorites" element={<FavoritesPage />} />
              <Route path="/subscriptions" element={<SubscriptionsPage />} />
              <Route path="/signup" element={<SignUpPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/menu" element={<MenuPage />} />
              <Route path="/movie/:id" element={<MovieDetailPage />} />
            </Routes>
          </div>
        </HashRouter>
      </FavoritesProvider>
    </AuthProvider>
  );
}

export default App;