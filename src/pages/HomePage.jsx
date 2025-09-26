import React, { useState, useEffect } from 'react'
import BlogCard from '../components/BlogCard'
import { markdownParser } from '../utils/markdownParser'

const HomePage = () => {
  const [articles, setArticles] = useState([])
  const [featuredArticles, setFeaturedArticles] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadArticles()
  }, [])



  const loadArticles = async () => {
    try {
      setLoading(true)
      const [allArticles, featured] = await Promise.all([
        markdownParser.loadAllArticles(),
        markdownParser.getFeaturedArticles(3)
      ])
      
      setArticles(allArticles)
      setFeaturedArticles(featured)
    } catch (error) {
      console.error('Failed to load articles:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-white py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading articles...</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="border-b border-gray-200 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold mb-4 font-lora text-gray-900">
            Foxicon Blog
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover the latest insights in web development and technology
          </p>
        </div>
      </section>

      {/* Articles */}
      <section className="py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {articles.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg">No articles found. Check back soon!</p>
            </div>
          ) : (
            <div className="space-y-0">
              {articles.map((article) => (
                <BlogCard key={article.slug} article={article} />
              ))}
            </div>
          )}
        </div>
      </section>


    </div>
  )
}

export default HomePage
