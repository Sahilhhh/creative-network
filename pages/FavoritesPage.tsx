
import React from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import { useFavorites } from '../context/FavoritesContext';
import type { Artist } from '../types';
import { ShareIcon, HeartIconSolid } from '../components/icons/Icons';

const FavoriteArtistCard: React.FC<{ artist: Artist }> = ({ artist }) => {
  const { removeFavorite } = useFavorites();

  return (
    <div className="flex items-start space-x-4">
      <Link to={`/artists/${artist.id}`}>
        <img src={artist.imageUrl} alt={artist.name} className="w-20 h-20 rounded-full object-cover border-2 border-gray-700"/>
      </Link>
      <div className="flex-1">
        <div className="flex justify-between items-start">
            <Link to={`/artists/${artist.id}`}>
                <h3 className="text-lg font-bold text-white">{artist.name}</h3>
                <p className="text-sm text-gray-400">{artist.role}</p>
                 <div className="text-xs text-yellow-500 mt-1 flex items-center">
                    More Details <span>+</span>
                </div>
            </Link>
          <div className="flex items-center space-x-3">
            <button className="text-gray-400 hover:text-white"><ShareIcon className="w-5 h-5" /></button>
            <button onClick={() => removeFavorite(artist.id)} className="text-gray-400 hover:text-white">
              <HeartIconSolid className="w-5 h-5 text-yellow-500" />
            </button>
          </div>
        </div>
        <p className="text-xs text-gray-500 mt-2">{artist.achievements[0]}</p>
      </div>
    </div>
  );
};

const FavoritesPage: React.FC = () => {
  const { favorites } = useFavorites();

  return (
    <Layout>
      <div className="p-4 bg-black min-h-screen">
        <h1 className="text-2xl font-bold mb-6 text-white">Favorites</h1>
        {favorites.length > 0 ? (
          <div className="space-y-6">
            {favorites.map(artist => (
              <FavoriteArtistCard key={artist.id} artist={artist} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-gray-400">You haven't added any favorites yet.</p>
            <Link to="/artists" className="mt-4 inline-block bg-yellow-500 text-black px-6 py-2 rounded-md font-semibold hover:bg-yellow-400">
              Explore Artists
            </Link>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default FavoritesPage;
