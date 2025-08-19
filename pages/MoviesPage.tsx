import React from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import { MOVIE_CATEGORIES, HERO_IMAGES } from '../constants';
import type { Movie } from '../types';
import { PlayIcon, PlusIcon } from '../components/icons/Icons';

// Reusable Movie Carousel Component
const MovieCarousel: React.FC<{ title: string; movies: Movie[] }> = ({ title, movies }) => (
  <section className="mb-10">
    <div className="flex justify-between items-center px-4 md:px-8 mb-4">
        <h2 className="text-xl font-bold">{title}</h2>
        <div className="hidden md:flex space-x-2">
            <button aria-label={`Scroll left in ${title}`} className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700">-</button>
            <button aria-label={`Scroll right in ${title}`} className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700">+</button>
        </div>
    </div>
    <div className="flex overflow-x-auto space-x-4 px-4 md:px-8 scrollbar-hide py-2">
      {movies.map(movie => (
        <Link to={`/movie/${movie.id}`} key={movie.id} className="flex-shrink-0 group">
          <img src={movie.imageUrl} alt={movie.title} className="w-36 md:w-48 h-auto rounded-lg aspect-[2/3] object-cover transition-transform duration-300 group-hover:scale-105" />
        </Link>
      ))}
    </div>
  </section>
);


const MoviesPage: React.FC = () => {
  return (
    <Layout>
      <div className="bg-[#141414] text-white">
        {/* Hero Section */}
        <section className="relative h-[60vh] md:h-[70vh]">
          <div className="absolute inset-0 z-0">
            <img src="https://picsum.photos/id/145/1200/800" alt="Anoushka Shankar" className="w-full h-full object-cover object-top" />
          </div>
          <div className="relative z-10 h-full flex flex-col justify-end p-4 md:p-8 bg-gradient-to-t from-[#141414] via-[#141414]/60 to-transparent">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-widest text-gray-300">The Creative Network Original</p>
              <h1 className="text-4xl md:text-6xl font-extrabold my-2">ANOUSHKA SHANKAR</h1>
              <div className="flex space-x-3 mt-4">
                <button className="flex items-center justify-center bg-yellow-500 text-black px-6 py-2 rounded-md font-bold space-x-2 hover:bg-yellow-400">
                  <PlayIcon className="h-5 w-5" />
                  <span>Play Now</span>
                </button>
                <button className="flex items-center justify-center bg-gray-700/60 text-white px-6 py-2 rounded-md font-bold space-x-2 backdrop-blur-sm hover:bg-gray-600">
                  <PlusIcon className="h-5 w-5" />
                  <span>My List</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Movie Carousels */}
        <div className="py-8">
            {MOVIE_CATEGORIES.map(category => (
                <MovieCarousel key={category.title} title={category.title} movies={category.movies} />
            ))}
        </div>

        {/* CTA Section */}
        <section className="container mx-auto px-6 md:px-8 py-16">
            <div className="relative rounded-lg overflow-hidden p-8 md:p-12 text-center bg-gray-900">
                <div className="absolute inset-0 grid grid-cols-5 gap-1 opacity-10 blur-[2px]">
                     {HERO_IMAGES.slice(0, 10).map((src, i) => (
                        <img key={i} src={src} alt="" className="w-full h-full object-cover"/>
                     ))}
                </div>
                <div className="relative z-10">
                    <h2 className="text-3xl font-bold mb-4">Start your free trial today!</h2>
                     <p className="text-gray-400 mb-8 max-w-2xl mx-auto">Don't wait! Join millions of users and start your journey into unlimited entertainment today. Cancel anytime.</p>
                    <Link to="/signup">
                        <button className="bg-yellow-500 text-black px-8 py-3 rounded-md font-bold hover:bg-yellow-400 transition-transform hover:scale-105">
                            Start Watching Now
                        </button>
                    </Link>
                </div>
            </div>
        </section>
      </div>
    </Layout>
  );
};

export default MoviesPage;