import React from 'react';
import { FaFacebook, FaInstagram, FaTwitter } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white p-8 mt-8 text-center">
      <div className="flex justify-center space-x-6 mb-4">
        <FaFacebook className="h-8 w-8 cursor-pointer hover:text-blue-500 transition-colors" />
        <FaInstagram className="h-8 w-8 cursor-pointer hover:text-pink-500 transition-colors" />
        <FaTwitter className="h-8 w-8 cursor-pointer hover:text-blue-400 transition-colors" />
      </div>
      <p>© {new Date().getFullYear()} Smart Shopping App. All rights reserved.</p>
      <p className="mt-2">
        Designed and developed with ❤️ for a smarter shopping experience.
      </p>
    </footer>
  );
};

export default Footer;
