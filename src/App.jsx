import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import HomePage from './pages/HomePage'
import BlogPost from './pages/BlogPost'
import CategoryPage from './pages/CategoryPage'
import AuthorPage from './pages/AuthorPage'
import AboutPage from './pages/AboutPage'
import BlogDataProvider from './components/BlogDataProvider'

function App() {
  return (
    <div className="min-h-screen bg-white">
      <BlogDataProvider>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/post/:slug" element={<BlogPost />} />
          <Route path="/category/:category" element={<CategoryPage />} />
          <Route path="/author/:author" element={<AuthorPage />} />
          <Route path="/about" element={<AboutPage />} />
        </Routes>
      </main>
      <Footer />
      </BlogDataProvider>
    </div>
  )
}

export default App