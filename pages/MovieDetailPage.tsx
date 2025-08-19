
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import Layout from '../components/Layout';
import { MOVIES } from '../constants';
import { PlayIcon, PlusIcon, InfoIcon } from '../components/icons/Icons';

const MovieDetailPage: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const movie = MOVIES.find(m => m.id === id) || MOVIES[0];
    const otherMovies = MOVIES.filter(m => m.id !== movie.id);

    return (
        <Layout>
            <div className="bg-[#141414] min-h-screen">
                <div className="relative">
                    <img src={movie.imageUrl} alt={movie.title} className="w-full h-[60vh] object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent"></div>
                </div>

                <div className="p-4 -mt-20 relative z-10">
                    <h1 className="text-3xl font-bold">{movie.title}</h1>
                    <p className="text-gray-400 text-sm mt-1">2h 15m | Biography, Drama</p>
                    
                    <div className="flex space-x-3 my-4">
                        <button className="flex-1 bg-yellow-500 text-black flex items-center justify-center py-3 rounded-md font-bold space-x-2">
                            <PlayIcon className="h-5 w-5"/>
                            <span>Play Movie</span>
                        </button>
                         <button className="flex-1 bg-gray-700 text-white flex items-center justify-center py-3 rounded-md font-bold space-x-2">
                            <PlusIcon className="h-5 w-5"/>
                            <span>My List</span>
                        </button>
                    </div>

                    <p className="text-gray-300 leading-relaxed text-sm">
                        Irrfan Khan was an Indian actor, who worked in Hindi cinema as well as British and American films. Cited in the media as one of the finest actors in Indian cinema, Khan's career spanned over 30 years and earned him numerous accolades.
                    </p>
                </div>
                
                <div className="p-4">
                    <h2 className="text-xl font-bold mb-4">Trending Now</h2>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                        {MOVIES.map(m => (
                             <Link to={`/movie/${m.id}`} key={m.id}>
                                <img src={m.imageUrl} alt={m.title} className="rounded-lg aspect-[2/3] object-cover" />
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default MovieDetailPage;
