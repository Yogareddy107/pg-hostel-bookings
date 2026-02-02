import { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from './Icon';

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-[#FF6A13] rounded-2xl flex items-center justify-center">
              <Icon name="Home" className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900">StayEase</span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <Link to="/" className="text-gray-700 hover:text-[#FF6A13] transition-colors duration-300 font-medium">
              Home
            </Link>
            <Link to="/explore" className="text-gray-700 hover:text-[#FF6A13] transition-colors duration-300 font-medium">
              Explore
            </Link>
            <Link to="/about" className="text-gray-700 hover:text-[#FF6A13] transition-colors duration-300 font-medium">
              About
            </Link>
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <button className="px-4 py-2 text-gray-700 hover:text-[#FF6A13] transition-colors duration-300 font-medium">
              Login
            </button>
            <button className="px-5 py-2.5 bg-[#FF6A13] text-white rounded-full font-medium hover:bg-[#E55A03] active:scale-95 transition-all duration-300">
              Become an Owner
            </button>
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-xl hover:bg-gray-100 transition-colors duration-300"
          >
            <Icon name={mobileMenuOpen ? 'X' : 'Menu'} className="w-6 h-6 text-gray-700" />
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-4 py-4 space-y-3">
          <Link to="/" className="block py-2 text-gray-700 hover:text-[#FF6A13] transition-colors duration-300 font-medium">
            Home
          </Link>
          <Link to="/explore" className="block py-2 text-gray-700 hover:text-[#FF6A13] transition-colors duration-300 font-medium">
            Explore
          </Link>
          <Link to="/about" className="block py-2 text-gray-700 hover:text-[#FF6A13] transition-colors duration-300 font-medium">
            About
          </Link>
          <div className="pt-3 border-t border-gray-100 space-y-2">
            <button className="w-full py-2.5 text-gray-700 hover:text-[#FF6A13] transition-colors duration-300 font-medium text-left">
              Login
            </button>
            <button className="w-full py-2.5 bg-[#FF6A13] text-white rounded-full font-medium hover:bg-[#E55A03] active:scale-95 transition-all duration-300">
              Become an Owner
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;