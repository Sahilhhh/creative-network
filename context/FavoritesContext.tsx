
import React, { createContext, useState, useContext, ReactNode } from 'react';
import type { Artist } from '../types';
import { ARTISTS } from '../constants';

interface FavoritesContextType {
  favorites: Artist[];
  addFavorite: (artist: Artist) => void;
  removeFavorite: (artistId: string) => void;
  isFavorite: (artistId: string) => boolean;
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined);

export const FavoritesProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [favorites, setFavorites] = useState<Artist[]>([ARTISTS[1], ARTISTS[3]]); // Pre-populate with some favorites

  const addFavorite = (artist: Artist) => {
    setFavorites((prev) => [...prev, artist]);
  };

  const removeFavorite = (artistId: string) => {
    setFavorites((prev) => prev.filter((artist) => artist.id !== artistId));
  };

  const isFavorite = (artistId: string) => {
    return favorites.some((artist) => artist.id === artistId);
  };

  return (
    <FavoritesContext.Provider value={{ favorites, addFavorite, removeFavorite, isFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
};

export const useFavorites = () => {
  const context = useContext(FavoritesContext);
  if (context === undefined) {
    throw new Error('useFavorites must be used within a FavoritesProvider');
  }
  return context;
};
