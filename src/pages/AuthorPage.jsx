import React from 'react'
import { Link } from 'react-router-dom'

const AuthorPage = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Breadcrumb */}
        <nav className="mb-8">
          <Link 
            to="/" 
            className="text-blue-600 hover:text-blue-700 font-medium transition-colors duration-200"
          >
            ← Back to Home
          </Link>
        </nav>

        {/* Author Profile */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <div className="text-center">
            <div className="w-32 h-32 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center text-white text-4xl font-semibold mx-auto mb-6">
              A
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-4 font-lora">Anonymous Author</h1>
            <p className="text-xl text-gray-600 mb-6">
              Tech enthusiast and developer passionate about sharing knowledge and creating amazing web experiences.
            </p>
            
            <div className="flex justify-center space-x-6 mb-8">
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">50+</div>
                <div className="text-gray-600">Articles</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">10k+</div>
                <div className="text-gray-600">Readers</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">5</div>
                <div className="text-gray-600">Years Writing</div>
              </div>
            </div>

            <div className="flex justify-center space-x-4">
              <a 
                href="#" 
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors duration-200"
              >
                Follow
              </a>
              <a 
                href="#" 
                className="border border-gray-300 text-gray-700 hover:bg-gray-100 px-6 py-3 rounded-lg font-semibold transition-colors duration-200"
              >
                Contact
              </a>
            </div>
          </div>
        </div>

        {/* About Section */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4 font-lora">About</h2>
          <div className="prose max-w-none">
            <p className="text-gray-700 leading-relaxed mb-4">
              Welcome to my corner of the web! I'm passionate about modern web development, 
              open-source technologies, and sharing knowledge with the developer community.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              With over 5 years of experience in full-stack development, I specialize in 
              React, Node.js, and cloud technologies. I believe in writing clean, maintainable 
              code and creating user experiences that make a difference.
            </p>
            <p className="text-gray-700 leading-relaxed">
              When I'm not coding, you can find me exploring new technologies, contributing to 
              open-source projects, or sharing insights with fellow developers through writing 
              and speaking at conferences.
            </p>
          </div>
        </div>

        {/* Skills Section */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4 font-lora">Skills & Expertise</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {[
              'React', 'JavaScript', 'TypeScript', 'Node.js',
              'Python', 'CSS', 'Tailwind CSS', 'MongoDB',
              'PostgreSQL', 'AWS', 'Docker', 'Git'
            ].map((skill) => (
              <div 
                key={skill}
                className="bg-blue-100 text-blue-800 px-3 py-2 rounded-lg text-center font-medium"
              >
                {skill}
              </div>
            ))}
          </div>
        </div>

        {/* Recent Articles */}
        <div className="bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 font-lora">Recent Articles</h2>
          <div className="space-y-4">
            <div className="border-b border-gray-200 pb-4">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                <Link to="/post/getting-started-with-react" className="hover:text-blue-600 transition-colors">
                  Getting Started with React: A Modern Approach
                </Link>
              </h3>
              <p className="text-gray-600 text-sm mb-2">
                React has revolutionized the way we build user interfaces...
              </p>
              <div className="text-sm text-gray-500">
                January 15, 2024 • 5 min read
              </div>
            </div>
            
            <div className="border-b border-gray-200 pb-4">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                <Link to="/post/building-with-vite" className="hover:text-blue-600 transition-colors">
                  Building Modern Web Applications with Vite
                </Link>
              </h3>
              <p className="text-gray-600 text-sm mb-2">
                Vite has emerged as a game-changing build tool for modern web development...
              </p>
              <div className="text-sm text-gray-500">
                February 10, 2024 • 7 min read
              </div>
            </div>
            
            <div className="pb-4">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                <Link to="/post/mastering-tailwind-css" className="hover:text-blue-600 transition-colors">
                  Mastering Tailwind CSS: Utility-First Styling
                </Link>
              </h3>
              <p className="text-gray-600 text-sm mb-2">
                Tailwind CSS has revolutionized how we approach styling in web development...
              </p>
              <div className="text-sm text-gray-500">
                March 5, 2024 • 8 min read
              </div>
            </div>
          </div>
          
          <div className="mt-6 text-center">
            <Link 
              to="/" 
              className="text-blue-600 hover:text-blue-700 font-medium transition-colors duration-200"
            >
              View All Articles →
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AuthorPage