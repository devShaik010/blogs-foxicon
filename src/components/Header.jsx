import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import SearchModal from './SearchModal'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isSearchOpen, setIsSearchOpen] = useState(false)

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <img 
              src="/foxicon-logo.png" 
              alt="Foxicon" 
              className="h-10 w-auto"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-gray-700 hover:text-gray-900 font-medium">
              Home
            </Link>
            <Link to="/category/tech" className="text-gray-700 hover:text-gray-900 font-medium">
              Technology
            </Link>
            <Link to="/category/programming" className="text-gray-700 hover:text-gray-900 font-medium">
              Programming
            </Link>
            <Link to="/category/tutorials" className="text-gray-700 hover:text-gray-900 font-medium">
              Tutorials
            </Link>
            <Link to="/about" className="text-gray-700 hover:text-gray-900 font-medium">
              About
            </Link>
          </nav>

          {/* Search and Mobile Menu */}
          <div className="flex items-center space-x-4">
            {/* Search Icon */}
            <button 
              onClick={() => setIsSearchOpen(true)}
              className="p-2 text-gray-500 hover:text-gray-700 transition-colors duration-200"
              title="Search articles"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden p-2 text-gray-500 hover:text-gray-700"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <nav className="flex flex-col space-y-4">
              <Link to="/" className="text-gray-700 hover:text-gray-900 font-medium" onClick={() => setIsMenuOpen(false)}>
                Home
              </Link>
              <Link to="/category/tech" className="text-gray-700 hover:text-gray-900 font-medium" onClick={() => setIsMenuOpen(false)}>
                Technology
              </Link>
              <Link to="/category/programming" className="text-gray-700 hover:text-gray-900 font-medium" onClick={() => setIsMenuOpen(false)}>
                Programming
              </Link>
              <Link to="/category/tutorials" className="text-gray-700 hover:text-gray-900 font-medium" onClick={() => setIsMenuOpen(false)}>
                Tutorials
              </Link>
              <Link to="/about" className="text-gray-700 hover:text-gray-900 font-medium" onClick={() => setIsMenuOpen(false)}>
                About
              </Link>
            </nav>
          </div>
        )}
      </div>

      {/* Search Modal */}
      <SearchModal 
        isOpen={isSearchOpen} 
        onClose={() => setIsSearchOpen(false)} 
      />
    </header>
  )
}

export default Header