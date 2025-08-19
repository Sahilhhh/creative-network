import React from 'react';
import Header from './Header';
import BottomNav from './BottomNav';
import { Link } from 'react-router-dom';
import { FacebookIcon, InstagramIcon, TwitterIcon, YouTubeIcon } from './icons/Icons';

interface LayoutProps {
  children: React.ReactNode;
  noPaddingTop?: boolean;
}

const Footer: React.FC = () => {
    const footerLinks = {
        'About': ['About Us', 'Features', 'News', 'Careers'],
        'Platform': ['TCN Business', 'For Education', 'For Artists'],
        'Contact': ['Contact Us', 'Help Center', 'TCN Community'],
        'Help': ['FAQ', 'Terms of Use', 'Privacy Policy', 'Cookies'],
    };

    return (
        <footer className="bg-black text-gray-400 pt-16 pb-24 md:pb-8 border-t border-gray-800">
            <div className="container mx-auto px-6 md:px-8">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    {Object.entries(footerLinks).map(([title, links]) => (
                        <div key={title}>
                            <h3 className="font-bold text-white mb-4">{title}</h3>
                            <ul className="space-y-3">
                                {links.map(link => (
                                    <li key={link}><Link to="#" className="hover:text-yellow-500 hover:underline">{link}</Link></li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
                <div className="mt-12 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center">
                    <div className="flex space-x-4 mb-6 md:mb-0">
                        <a href="#" aria-label="Facebook" className="hover:text-yellow-500"><FacebookIcon /></a>
                        <a href="#" aria-label="Twitter" className="hover:text-yellow-500"><TwitterIcon /></a>
                        <a href="#" aria-label="Instagram" className="hover:text-yellow-500"><InstagramIcon /></a>
                        <a href="#" aria-label="YouTube" className="hover:text-yellow-500"><YouTubeIcon /></a>
                    </div>
                    <p className="text-sm text-center">&copy; {new Date().getFullYear()} The Creative Network. All Rights Reserved.</p>
                </div>
            </div>
        </footer>
    );
};


const Layout: React.FC<LayoutProps> = ({ children, noPaddingTop }) => {
  return (
    <div className="bg-[#141414] min-h-screen">
      <Header />
      <main className={noPaddingTop ? '' : 'md:pt-16'}>
        {children}
      </main>
      <Footer />
      <BottomNav />
    </div>
  );
};

export default Layout;