import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import { GENRES, HERO_IMAGES } from '../constants';
import { ArrowRightIcon, ChevronDownIcon, ChevronUpIcon, ComputerDesktopIcon, DevicePhoneMobileIcon, DeviceTabletIcon, TvIcon } from '../components/icons/Icons';
import type { Genre } from '../types';

const GenreCard: React.FC<{ genre: Genre }> = ({ genre }) => {
  return (
    <Link to="#" className="bg-[#1f1f1f] rounded-lg overflow-hidden group hover:bg-gray-800 transition-colors duration-300">
      <div className={`aspect-square ${Array.isArray(genre.image) ? 'grid grid-cols-2' : ''}`}>
        {Array.isArray(genre.image) ? (
          genre.image.map((img, index) => (
            <img key={index} src={img} alt={`${genre.name} collage ${index + 1}`} className="w-full h-full object-cover" />
          ))
        ) : (
          <img src={genre.image} alt={genre.name} className="w-full h-full object-cover" />
        )}
      </div>
      <div className="p-4 flex justify-between items-center">
        <h3 className="font-semibold">{genre.name}</h3>
        <ArrowRightIcon className="h-5 w-5 text-gray-400 group-hover:text-yellow-500 transition-colors" />
      </div>
    </Link>
  );
};

const FaqItem: React.FC<{ question: string; answer: string; isOpen: boolean; onClick: () => void }> = ({ question, answer, isOpen, onClick }) => {
  return (
    <div className="border-b border-gray-800 py-4">
      <button onClick={onClick} className="w-full flex justify-between items-center text-left text-lg font-semibold">
        <span>{question}</span>
        {isOpen ? <ChevronUpIcon className="h-6 w-6 text-yellow-500" /> : <ChevronDownIcon className="h-6 w-6" />}
      </button>
      {isOpen && (
        <div className="mt-3 text-gray-400">
          <p>{answer}</p>
        </div>
      )}
    </div>
  );
};

const HomePage: React.FC = () => {
    const [openFaq, setOpenFaq] = useState<number | null>(0);

    const faqData = [
        { q: 'What is The Creative Network?', a: 'The Creative Network is a streaming service that offers a wide variety of award-winning TV shows, movies, anime, documentaries, and more on thousands of internet-connected devices.' },
        { q: 'How much does The Creative Network cost?', a: 'Watch The Creative Network on your smartphone, tablet, Smart TV, laptop, or streaming device, all for one fixed monthly fee. Plans range from $9.99 to $16.99 a month. No extra costs, no contracts.' },
        { q: 'How do I sign up for The Creative Network?', a: 'Signing up is easy! Just choose a plan that works for you, create an account with your email address and password, and enter your payment information to start watching.' },
        { q: 'What content is available on The Creative Network?', a: 'We have an extensive library of feature films, documentaries, TV shows, anime, award-winning TCN originals, and more. Watch as much as you want, anytime you want.' },
    ];
    
  return (
    <Layout>
      {/* Hero Section */}
      <div className="relative h-[70vh] md:h-screen flex items-center justify-center text-center overflow-hidden bg-black">
        <div className="absolute inset-0 grid grid-cols-4 md:grid-cols-5 gap-2 opacity-20 blur-[3px] scale-110">
          {HERO_IMAGES.map((src, i) => (
            <div key={i} className="w-full h-full">
              <img src={src} alt={`background collage ${i+1}`} className="w-full h-full object-cover" />
            </div>
          ))}
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
        
        <div className="relative z-10 p-6 max-w-4xl mx-auto">
            <div className="mb-4">
                <span className="font-bold text-4xl md:text-5xl">the</span>
                <h1 className="text-4xl md:text-6xl font-extrabold uppercase tracking-wider">Creative Network</h1>
            </div>
          <h2 className="text-2xl md:text-4xl font-light text-gray-200 mb-6">The Best Streaming Experience</h2>
          <p className="text-base md:text-lg text-gray-400 mb-8">
            Experience our wide variety of content, including the latest blockbusters, classic movies, popular TV shows, and more. You can also create your own watchlists, so you can easily find the content you want to watch.
          </p>
          <Link to="/signup">
            <button className="bg-yellow-500 text-black px-8 py-3 rounded-md font-bold hover:bg-yellow-400 transition-transform hover:scale-105">
              Start Watching Now
            </button>
          </Link>
        </div>
      </div>

      <div className="bg-black py-16">
        {/* Categories Section */}
        <div className="container mx-auto px-6 md:px-8 mb-20">
            <h2 className="text-3xl font-bold mb-2 text-center">Explore our wide variety of categories</h2>
            <p className="text-gray-400 text-center mb-8">Discover a world of entertainment tailored to your tastes.</p>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
            {GENRES.map((genre) => (
                <GenreCard key={genre.name} genre={genre} />
            ))}
            </div>
        </div>

        {/* Devices Section */}
        <div className="container mx-auto px-6 md:px-8 mb-20 text-center">
            <h2 className="text-3xl font-bold mb-2">We provide you streaming experience across various devices</h2>
            <p className="text-gray-400 mb-8">Watch TCN on any of your favorite devices.</p>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                <div className="bg-[#1a1a1a] p-8 rounded-lg">
                    <DevicePhoneMobileIcon className="h-10 w-10 mx-auto mb-4 text-yellow-500"/>
                    <h3 className="text-xl font-bold mb-2">Smartphones</h3>
                    <p className="text-gray-400">Stream on the go with our mobile app for iOS and Android.</p>
                </div>
                <div className="bg-[#1a1a1a] p-8 rounded-lg">
                    <DeviceTabletIcon className="h-10 w-10 mx-auto mb-4 text-yellow-500"/>
                    <h3 className="text-xl font-bold mb-2">Tablet</h3>
                    <p className="text-gray-400">A bigger screen for a better viewing experience, wherever you are.</p>
                </div>
                <div className="bg-[#1a1a1a] p-8 rounded-lg">
                    <TvIcon className="h-10 w-10 mx-auto mb-4 text-yellow-500"/>
                    <h3 className="text-xl font-bold mb-2">Smart TV</h3>
                    <p className="text-gray-400">The ultimate home cinema experience on your Smart TV.</p>
                </div>
                <div className="bg-[#1a1a1a] p-8 rounded-lg">
                    <ComputerDesktopIcon className="h-10 w-10 mx-auto mb-4 text-yellow-500"/>
                    <h3 className="text-xl font-bold mb-2">Laptop</h3>
                    <p className="text-gray-400">Work and play. Watch directly on your laptop or desktop computer.</p>
                </div>
            </div>
        </div>
        
        {/* FAQ Section */}
        <div className="container mx-auto px-6 md:px-8 mb-20">
            <h2 className="text-3xl font-bold text-center mb-8">Frequently Asked Questions</h2>
            <div className="max-w-3xl mx-auto">
                {faqData.map((faq, index) => (
                    <FaqItem 
                        key={index}
                        question={faq.q}
                        answer={faq.a}
                        isOpen={openFaq === index}
                        onClick={() => setOpenFaq(openFaq === index ? null : index)}
                    />
                ))}
            </div>
            <div className="text-center mt-8">
                <button className="border border-yellow-500 text-yellow-500 px-6 py-2 rounded-md font-semibold hover:bg-yellow-500 hover:text-black transition-colors">
                    Contact Us
                </button>
            </div>
        </div>
        
        {/* Pricing Section */}
        <div className="container mx-auto px-6 md:px-8 mb-20 text-center">
            <h2 className="text-3xl font-bold mb-2">Choose the plan that's right for you</h2>
            <p className="text-gray-400 mb-8">Join TCN and watch all you want. Cance anytime.</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                <div className="bg-[#1a1a1a] p-8 rounded-lg border border-gray-800 flex flex-col">
                    <h3 className="text-2xl font-bold mb-2 text-yellow-500">Basic Plan</h3>
                    <p className="text-gray-400 mb-4 flex-grow">Good video quality in SD (480p). Watch on 1 device at a time.</p>
                    <p className="text-4xl font-bold my-4">$9.99<span className="text-lg font-normal text-gray-400">/mo</span></p>
                    <button className="w-full mt-4 bg-transparent border-2 border-yellow-500 text-yellow-500 font-bold py-3 rounded-md hover:bg-yellow-500 hover:text-black transition-colors">Buy Now</button>
                </div>
                <div className="bg-yellow-500 p-8 rounded-lg text-black flex flex-col ring-4 ring-yellow-400">
                     <h3 className="text-2xl font-bold mb-2">Standard Plan</h3>
                    <p className="text-gray-800 mb-4 flex-grow">Great video quality in Full HD (1080p). Watch on 2 devices at a time.</p>
                    <p className="text-4xl font-bold my-4">$13.99<span className="text-lg font-normal text-gray-800">/mo</span></p>
                    <button className="w-full mt-4 bg-black text-yellow-500 font-bold py-3 rounded-md hover:bg-gray-800 transition-colors">Buy Now</button>
                </div>
                <div className="bg-[#1a1a1a] p-8 rounded-lg border border-gray-800 flex flex-col">
                     <h3 className="text-2xl font-bold mb-2 text-yellow-500">Premium Plan</h3>
                    <p className="text-gray-400 mb-4 flex-grow">Our best video quality in Ultra HD (4K) and HDR. Watch on 4 devices at a time.</p>
                    <p className="text-4xl font-bold my-4">$16.99<span className="text-lg font-normal text-gray-400">/mo</span></p>
                    <button className="w-full mt-4 bg-transparent border-2 border-yellow-500 text-yellow-500 font-bold py-3 rounded-md hover:bg-yellow-500 hover:text-black transition-colors">Buy Now</button>
                </div>
            </div>
        </div>

        {/* CTA Section */}
        <div className="container mx-auto px-6 md:px-8">
            <div className="relative rounded-lg overflow-hidden p-8 md:p-12 text-center bg-gray-900">
                <div className="absolute inset-0 grid grid-cols-5 gap-1 opacity-10 blur-[2px]">
                     {HERO_IMAGES.slice(10, 20).map((src, i) => (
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
        </div>

      </div>
    </Layout>
  );
};

export default HomePage;