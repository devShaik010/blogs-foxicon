import React, { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import BlogCard from '../components/BlogCard'
import { getAllArticles } from '../articles'

const CategoryPage = () => {
  const { category } = useParams()
  const [articles, setArticles] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadCategoryArticles()
  }, [category])

  const loadCategoryArticles = async () => {
    try {
      setLoading(true)
      const allArticles = getAllArticles()
      const categoryArticles = allArticles.filter(article => 
        article.tags.some(tag => tag.toLowerCase() === category.toLowerCase())
      )
      setArticles(categoryArticles)
    } catch (error) {
      console.error('Failed to load category articles:', error)
    } finally {
      setLoading(false)
    }
  }

  const categoryName = category.charAt(0).toUpperCase() + category.slice(1)

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading articles...</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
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
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 font-lora">
            {categoryName} Articles
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explore our collection of {categoryName.toLowerCase()} articles and tutorials
          </p>
        </div>

        {/* Articles Grid */}
        {articles.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-6xl text-gray-300 mb-6">📂</div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">No Articles Found</h2>
            <p className="text-gray-600 mb-8">
              We don't have any articles in the {categoryName} category yet.
            </p>
            <Link 
              to="/" 
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors duration-200"
            >
              Browse All Articles
            </Link>
          </div>
        ) : (
          <>
            <div className="mb-8">
              <p className="text-gray-600">
                Found {articles.length} article{articles.length !== 1 ? 's' : ''} in {categoryName}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {articles.map((article) => (
                <BlogCard key={article.slug} article={article} />
              ))}
            </div>
          </>
        )}

        {/* Categories Section */}
        <section className="mt-16 pt-16 border-t border-gray-200">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 font-lora">Explore Other Categories</h2>
            <div className="flex flex-wrap justify-center gap-4">
              {['React', 'JavaScript', 'CSS', 'Node.js', 'Python', 'General'].map((cat) => (
                <Link
                  key={cat}
                  to={`/category/${cat.toLowerCase()}`}
                  className={`px-6 py-3 rounded-lg font-medium transition-colors duration-200 ${
                    cat.toLowerCase() === category.toLowerCase()
                      ? 'bg-blue-600 text-white'
                      : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
                  }`}
                >
                  {cat}
                </Link>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

export default CategoryPage