import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import { ARTISTS } from '../constants';
import type { Artist } from '../types';
import { useFavorites } from '../context/FavoritesContext';
import { SearchIcon, ChevronDownIcon, XIcon, ShareIcon, HeartIcon, HeartIconSolid, MenuIcon } from '../components/icons/Icons';

const ArtistCard: React.FC<{ artist: Artist }> = ({ artist }) => {
  const { isFavorite, addFavorite, removeFavorite } = useFavorites();
  const favorite = isFavorite(artist.id);

  const toggleFavorite = () => {
    if (favorite) {
      removeFavorite(artist.id);
    } else {
      addFavorite(artist);
    }
  };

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
            <button onClick={toggleFavorite} className="text-gray-400 hover:text-white">
              {favorite ? <HeartIconSolid className="w-5 h-5 text-yellow-500" /> : <HeartIcon className="w-5 h-5" />}
            </button>
          </div>
        </div>
        <p className="text-xs text-gray-500 mt-2">{artist.achievements[0]}</p>
      </div>
    </div>
  );
};

const SelectField: React.FC<{label: string}> = ({label}) => (
    <div className="relative">
        <select className="w-full bg-gray-800 border border-gray-700 rounded-md py-3 px-4 appearance-none focus:outline-none focus:ring-2 focus:ring-yellow-500 text-white">
            <option>{label}</option>
        </select>
        <ChevronDownIcon className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
    </div>
);

const SearchForm: React.FC = () => (
    <div className="relative bg-black bg-opacity-70 backdrop-blur-sm p-6 rounded-lg w-full max-w-sm">
        <div className="relative mb-4">
            <input type="text" placeholder="Search your artist here" className="w-full bg-gray-800 border border-gray-700 rounded-full py-3 pl-4 pr-12 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-yellow-500" />
            <SearchIcon className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" />
        </div>
        <div className="grid grid-cols-1 gap-4">
            <SelectField label="Select Country"/>
            <SelectField label="Select State"/>
            <SelectField label="Select City"/>
            <SelectField label="Select Industry"/>
            <SelectField label="Select Category"/>
            <SelectField label="Select Organisation"/>
        </div>
        <button className="w-full mt-6 bg-gray-200 text-black font-bold py-3 rounded-md hover:bg-white transition-colors">Search</button>
        <p className="absolute bottom-2 right-4 text-xs text-gray-400">
            Artwork By <span className="font-semibold text-gray-300">@dopaminefactory</span>
        </p>
    </div>
);

const HeroContent: React.FC = () => (
    <div className="relative z-10 w-full h-full flex flex-col items-center justify-center text-center md:items-end md:text-right md:pr-[10%] p-4">
        <div className="w-full max-w-sm">
            <div className="mb-6">
                 <span className="font-bold text-3xl">the</span>
                 <h1 className="text-4xl font-extrabold uppercase tracking-wider">Creative Network</h1>
            </div>
            <SearchForm />
        </div>
    </div>
);

const ArtistDirectoryPage: React.FC = () => {
  const [filters, setFilters] = useState(['India', 'Tamil Nadu', 'Chennai', 'Music', 'Composer']);

  const removeFilter = (filterToRemove: string) => {
    setFilters(filters.filter(f => f !== filterToRemove));
  };
  
  return (
    <Layout noPaddingTop>
      <div className="bg-black">
        {/* Search & Filter Section - Hero */}
        <div className="relative h-screen w-full">
            {/* Mobile Background */}
            <div 
                className="absolute inset-0 md:hidden"
                style={{backgroundImage: "url('https://images.unsplash.com/photo-1581333100576-b731c23883a4?q=80&w=987&auto=format&fit=crop')", backgroundSize: 'cover', backgroundPosition: 'center'}}
            />
            {/* Desktop Background */}
            <div 
                className="absolute inset-0 hidden md:block"
                style={{backgroundImage: "url('https://images.unsplash.com/photo-1561701383-35c8427a5b3a?q=80&w=2070&auto=format&fit=crop')", backgroundSize: 'cover', backgroundPosition: 'center'}}
            />
            <div className="absolute inset-0 bg-black bg-opacity-40" />
            <HeroContent />
        </div>


        {/* Applied Filters & Results */}
        <div className="p-4 bg-black">
          <div className="flex flex-wrap gap-2 items-center mb-6">
            {filters.map(filter => (
              <div key={filter} className="bg-yellow-500 text-black text-xs font-semibold px-3 py-1 rounded-full flex items-center gap-2">
                <span>{filter}</span>
                <button onClick={() => removeFilter(filter)}><XIcon className="w-3 h-3"/></button>
              </div>
            ))}
            <button className="ml-auto text-gray-400"><MenuIcon /></button>
          </div>

          <div className="space-y-6 pb-24">
            {ARTISTS.map(artist => (
              <ArtistCard key={artist.id} artist={artist} />
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default ArtistDirectoryPage;