import React from 'react'
import { Link } from 'react-router-dom'

const AboutPage = () => {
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

        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 font-lora">
            About Foxicon Blog
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Your trusted source for modern web development insights, tutorials, and industry trends.
          </p>
        </div>

        {/* Mission Section */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 font-lora">Our Mission</h2>
          <div className="prose max-w-none">
            <p className="text-gray-700 leading-relaxed text-lg mb-6">
              At Foxicon Blog, we're passionate about empowering developers with the knowledge 
              and tools they need to build amazing web applications. Our mission is to bridge 
              the gap between complex technologies and practical implementation through 
              high-quality, accessible content.
            </p>
            <p className="text-gray-700 leading-relaxed text-lg">
              We believe that great software is built by great developers, and great developers 
              are made through continuous learning, sharing, and community support.
            </p>
          </div>
        </div>

        {/* What We Cover */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 font-lora">What We Cover</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Frontend Development</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• React and Modern JavaScript</li>
                <li>• CSS and Styling Frameworks</li>
                <li>• Performance Optimization</li>
                <li>• User Experience Design</li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Backend Development</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• Node.js and API Design</li>
                <li>• Database Architecture</li>
                <li>• Cloud Deployment</li>
                <li>• Security Best Practices</li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">DevOps & Tools</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• Build Tools and Bundlers</li>
                <li>• Version Control</li>
                <li>• CI/CD Pipelines</li>
                <li>• Monitoring and Debugging</li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Industry Insights</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• Technology Trends</li>
                <li>• Career Development</li>
                <li>• Open Source Projects</li>
                <li>• Community Highlights</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Values Section */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 font-lora">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Quality First</h3>
              <p className="text-gray-700">
                Every article is thoroughly researched, tested, and reviewed to ensure accuracy and practical value.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Community Driven</h3>
              <p className="text-gray-700">
                We believe in the power of community and strive to create content that serves developers' real needs.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Always Learning</h3>
              <p className="text-gray-700">
                Technology evolves rapidly, and so do we. We're committed to staying current with the latest trends.
              </p>
            </div>
          </div>
        </div>

        {/* Team Section */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 font-lora">Our Team</h2>
          <div className="text-center">
            <div className="w-32 h-32 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-4xl text-white font-bold">F</span>
            </div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">The Foxicon Team</h3>
            <p className="text-gray-700 max-w-2xl mx-auto">
              We're a team of passionate developers, designers, and technical writers who share a 
              common goal: making web development more accessible and enjoyable for everyone. 
              Our diverse backgrounds and experiences allow us to cover a wide range of topics 
              and perspectives in the ever-evolving world of technology.
            </p>
          </div>
        </div>

        {/* Contact Section */}
        <div className="bg-white rounded-lg shadow-md p-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 font-lora">Get In Touch</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Connect With Us</h3>
              <p className="text-gray-700 mb-6">
                Have a question, suggestion, or just want to say hello? We'd love to hear from you!
              </p>
              <div className="space-y-4">
                <div className="flex items-center">
                  <svg className="w-5 h-5 text-gray-500 mr-3" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                    <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                  </svg>
                  <span className="text-gray-700">hello@blogs.foxicon.app</span>
                </div>
                <div className="flex items-center">
                  <svg className="w-5 h-5 text-gray-500 mr-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                  </svg>
                  <span className="text-gray-700">Follow us on social media</span>
                </div>
              </div>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Contribute</h3>
              <p className="text-gray-700 mb-6">
                Interested in writing for us? We're always looking for talented writers and developers 
                to share their expertise with our community.
              </p>
              <Link 
                to="mailto:hello@blogs.foxicon.app"
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors duration-200 inline-block"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AboutPage