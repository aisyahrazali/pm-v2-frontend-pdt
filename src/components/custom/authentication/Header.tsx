import { ChevronDown, Menu, X } from 'lucide-react';
import { useState } from 'react';
import logoImage from '../../../../public/images/login/logoImage.png';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="w-full bg-white mt-3 sm:mt-4 md:mt-6">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8 flex justify-center">
        <div className="relative flex items-center h-12 sm:h-14 md:h-16 mx-2 sm:mx-4 px-3 sm:px-4 md:px-6 border border-gray-200 rounded-full gap-4 sm:gap-6 md:gap-10 w-fit">
          {/* Logo */}
          <div className="flex items-center">
            <img
              src={logoImage}
              alt="iNeighbour Logo"
              className="h-6 sm:h-7 md:h-8 w-auto object-contain"
            />
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden flex items-center text-gray-600 hover:text-gray-900"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <div className="flex items-center space-x-1 text-gray-600 hover:text-gray-900 cursor-pointer">
              <span>Products</span>
              <ChevronDown className="w-4 h-4" />
            </div>
            <div className="flex items-center space-x-1 text-gray-600 hover:text-gray-900 cursor-pointer">
              <span>Solutions</span>
              <ChevronDown className="w-4 h-4" />
            </div>
            <div className="flex items-center space-x-1 text-gray-600 hover:text-gray-900 cursor-pointer">
              <span>Support</span>
              <ChevronDown className="w-4 h-4" />
            </div>
            <div className="text-gray-600 hover:text-gray-900 cursor-pointer">
              <span>Pricing</span>
            </div>
            <div className="flex items-center space-x-1 text-gray-600 hover:text-gray-900 cursor-pointer">
              <span>About Us</span>
              <ChevronDown className="w-4 h-4" />
            </div>
            <div className="flex items-center space-x-1 text-gray-600 hover:text-gray-900 cursor-pointer">
              <span>Resources</span>
              <ChevronDown className="w-4 h-4" />
            </div>
          </nav>

          {/* Mobile Navigation Menu */}
          {isMenuOpen && (
            <div className="absolute top-full left-0 right-0 mt-2 py-2 bg-white rounded-lg border border-gray-200 shadow-lg md:hidden">
              <div className="flex flex-col space-y-1">
                <div className="flex items-center justify-between px-4 py-2 text-gray-600 hover:bg-gray-50 cursor-pointer">
                  <span>Products</span>
                  <ChevronDown className="w-4 h-4" />
                </div>
                <div className="flex items-center justify-between px-4 py-2 text-gray-600 hover:bg-gray-50 cursor-pointer">
                  <span>Solutions</span>
                  <ChevronDown className="w-4 h-4" />
                </div>
                <div className="flex items-center justify-between px-4 py-2 text-gray-600 hover:bg-gray-50 cursor-pointer">
                  <span>Support</span>
                  <ChevronDown className="w-4 h-4" />
                </div>
                <div className="px-4 py-2 text-gray-600 hover:bg-gray-50 cursor-pointer">
                  <span>Pricing</span>
                </div>
                <div className="flex items-center justify-between px-4 py-2 text-gray-600 hover:bg-gray-50 cursor-pointer">
                  <span>About Us</span>
                  <ChevronDown className="w-4 h-4" />
                </div>
                <div className="flex items-center justify-between px-4 py-2 text-gray-600 hover:bg-gray-50 cursor-pointer">
                  <span>Resources</span>
                  <ChevronDown className="w-4 h-4" />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}