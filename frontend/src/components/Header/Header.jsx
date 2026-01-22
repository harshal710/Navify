import React from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import Logo from '../../assets/Logo.jpeg';

const Header = () => {
  const location = useLocation();

  return (
    <>
      {/* Show the header only if not on login/signup pages */}
      {!(location.pathname === '/login' || location.pathname === '/signup') && (
        <header className="bg-blue-500 text-white p-4 flex justify-between items-center shadow-md fixed top-0 w-full z-10">
          <div className="text-2xl font-bold flex flex-row space-x-3 items-center">
            <img src={Logo} alt="Smart Shopping Logo" className="h-12 w-auto" />
            <h1>Navify</h1>
          </div>
          <nav className="space-x-8 text-lg">
            <Link to="/home" className="hover:text-yellow-400 transition-colors">Home</Link>
            <Link to="/about" className="hover:text-yellow-400 transition-colors">About</Link>
            <Link to="/contact-us" className="hover:text-yellow-400 transition-colors">Contact Us</Link>
          </nav>
        </header>
      )}

      {/* Content Outlet */}
      <div className={`pt-16 ${location.pathname === '/login' || location.pathname === '/signup' ? 'pt-0' : ''}`}>
        <Outlet />
      </div>
    </>
  );
};

export default Header;
