import React from 'react';
import { Mail, Youtube, Twitter, Instagram } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="absolute bottom-0 left-0 right-0 bg-red-400 text-white">
      <div className="flex justify-between items-center px-6 py-4">
        {/* Left side navigation */}
        <div className="flex items-center space-x-6">
          <div className="text-xl font-bold">StumblI</div>
          <nav className="flex space-x-4 text-sm">
            <a href="#" className="hover:underline">What&apos;s New</a>
            <a href="#" className="hover:underline">Discover</a>
            <a href="#" className="hover:underline">Pricing</a>
            <a href="#" className="hover:underline">Help</a>
          </nav>
        </div>
        
        {/* Right side social icons and hosting text */}
        <div className="flex items-center space-x-4">
          <div className="flex space-x-3">
            <Mail className="w-5 h-5 hover:opacity-80 cursor-pointer" />
            <Youtube className="w-5 h-5 hover:opacity-80 cursor-pointer" />
            <Twitter className="w-5 h-5 hover:opacity-80 cursor-pointer" />
            <Instagram className="w-5 h-5 hover:opacity-80 cursor-pointer" />
          </div>
          <div className="text-sm">
            Host your events with StumblI ↗
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;