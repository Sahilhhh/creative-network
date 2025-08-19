
import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Layout from '../components/Layout';
import { ARTISTS } from '../constants';
import { useFavorites } from '../context/FavoritesContext';
import { ShareIcon, HeartIcon, HeartIconSolid, ChevronUpIcon, ChevronDownIcon, SpotifyIcon, YouTubeIcon, InstagramIcon, ArrowRightIcon } from '../components/icons/Icons';

const ArtistDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const artist = ARTISTS.find(a => a.id === id);
  const { isFavorite, addFavorite, removeFavorite } = useFavorites();
  const [showMore, setShowMore] = useState(false);
  
  if (!artist) {
    return <Layout><div className="p-4 text-center">Artist not found</div></Layout>;
  }

  const favorite = isFavorite(artist.id);
  const toggleFavorite = () => {
    if (favorite) removeFavorite(artist.id);
    else addFavorite(artist);
  };

  const otherArtists = ARTISTS.filter(a => a.id !== id).slice(0, 3);

  return (
    <Layout>
      <div className="bg-black min-h-screen p-4">
        <div className="flex items-center space-x-4 mb-6">
          <img src={artist.imageUrl} alt={artist.name} className="w-24 h-24 rounded-full object-cover border-4 border-gray-800" />
          <div>
            <h1 className="text-2xl font-bold">{artist.name}</h1>
            <p className="text-sm text-gray-400">{artist.role}</p>
          </div>
        </div>
        
        <div className="flex items-center justify-between mb-6">
            <p className="text-sm text-gray-500">www.{artist.id}.com</p>
            <div className="flex items-center space-x-4">
                <button className="text-gray-400 hover:text-white"><ShareIcon/></button>
                <button onClick={toggleFavorite}>
                    {favorite ? <HeartIconSolid className="text-yellow-500"/> : <HeartIcon/>}
                </button>
            </div>
        </div>

        <div className="text-gray-300 text-sm leading-relaxed mb-4">
            <p className={showMore ? '' : 'line-clamp-4'}>
                {artist.description}
            </p>
            <button onClick={() => setShowMore(!showMore)} className="text-yellow-500 font-semibold mt-1 flex items-center">
                {showMore ? 'Less' : 'More'} {showMore ? <ChevronUpIcon/> : <ChevronDownIcon/>}
            </button>
        </div>

        <div className="mb-6">
            <h3 className="font-semibold mb-2">Awards:</h3>
            <p className="text-sm text-gray-400">{artist.achievements.join(', ')}</p>
        </div>

        <div className="mb-8">
            <h3 className="font-semibold mb-3">Social Media Handles</h3>
            <div className="flex space-x-4">
                {artist.socials.spotify && <a href={artist.socials.spotify} className="bg-gray-800 p-3 rounded-full hover:bg-green-500"><SpotifyIcon/></a>}
                {artist.socials.youtube && <a href={artist.socials.youtube} className="bg-gray-800 p-3 rounded-full hover:bg-red-600"><YouTubeIcon/></a>}
                {artist.socials.instagram && <a href={artist.socials.instagram} className="bg-gray-800 p-3 rounded-full hover:bg-pink-500"><InstagramIcon/></a>}
            </div>
        </div>

        <p className="text-xs text-gray-600 mb-8">Last updated 23rd July 2024</p>
        
        <div className="border-t border-gray-800 pt-6">
            <h3 className="font-semibold mb-4">Similar artists on the field</h3>
            <div className="space-y-4">
            {otherArtists.map(other => (
                <Link to={`/artists/${other.id}`} key={other.id} className="flex items-center space-x-4 group">
                    <img src={other.imageUrl} alt={other.name} className="w-16 h-16 rounded-lg object-cover"/>
                    <div>
                        <h4 className="font-bold">{other.name}</h4>
                        <p className="text-sm text-gray-400">{other.role}</p>
                    </div>
                    <ArrowRightIcon className="ml-auto text-gray-600 group-hover:text-yellow-500"/>
                </Link>
            ))}
            </div>
        </div>

      </div>
    </Layout>
  );
};

export default ArtistDetailPage;
