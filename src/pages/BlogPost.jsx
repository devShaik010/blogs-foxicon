import React, { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import MarkdownRenderer from '../components/MarkdownRenderer'
import { markdownParser, formatDate } from '../utils/markdownParser'

const BlogPost = () => {
  const { slug } = useParams()
  const [article, setArticle] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    loadArticle()
  }, [slug])

  const loadArticle = async () => {
    try {
      setLoading(true)
      setError(null)
      
      const articleData = await markdownParser.loadArticle(slug)
      
      if (!articleData) {
        setError('Article not found')
        return
      }
      
      setArticle(articleData)
    } catch (err) {
      console.error('Failed to load article:', err)
      setError('Failed to load article')
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading article...</p>
          </div>
        </div>
      </div>
    )
  }

  if (error || !article) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="text-6xl text-gray-300 mb-4">📄</div>
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Article Not Found</h1>
            <p className="text-gray-600 mb-8">{error || 'The article you are looking for does not exist.'}</p>
            <Link 
              to="/" 
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors duration-200"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Article Header */}
      <article className="bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Breadcrumb */}
          <nav className="mb-8">
            <Link 
              to="/" 
              className="text-blue-600 hover:text-blue-700 font-medium transition-colors duration-200"
            >
              ← Back to Articles
            </Link>
          </nav>

          {/* Article Header */}
          <header className="mb-12">
            {/* Title */}
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 font-lora leading-tight">
              {article.title}
            </h1>

            {/* Meta Information */}
            <div className="flex items-center text-gray-500 text-sm mb-8">
              <time dateTime={article.date}>
                {formatDate(article.date)}
              </time>
              <span className="mx-2">•</span>
              <span>{article.readingTime}</span>
            </div>
          </header>

          {/* Article Content */}
          <div className="prose prose-lg max-w-none prose-headings:font-lora prose-headings:text-gray-900 prose-p:text-gray-700 prose-p:leading-relaxed">
            <MarkdownRenderer 
              content={article.content} 
              title={article.title}
              showShare={true}
            />
          </div>
        </div>
      </article>
    </div>
  )
}

export default BlogPost