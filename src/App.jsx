import React from 'react'
import { Routes, Route, Navigate, useParams } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import HomePage from './pages/HomePage'
import ArticlePage from './pages/ArticlePage'
import CategoryPage from './pages/CategoryPage'
import AuthorPage from './pages/AuthorPage'
import AboutPage from './pages/AboutPage'
import NotFoundPage from './pages/NotFoundPage'

// Legacy redirect component for old /post/ URLs
const LegacyPostRedirect = () => {
  const { slug } = useParams()
  return <Navigate to={`/article/${slug}`} replace />
}

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/article/:id" element={<ArticlePage />} />
          <Route path="/post/:slug" element={<LegacyPostRedirect />} />
          <Route path="/category/:category" element={<CategoryPage />} />
          <Route path="/author/:author" element={<AuthorPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/404" element={<NotFoundPage />} />
          <Route path="*" element={<Navigate to="/404" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App