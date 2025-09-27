import React from 'react'
import { Link } from 'react-router-dom'

const BlogCard = ({ article, size = 'default' }) => {
  const cardClass = size === 'large' 
    ? 'md:flex md:items-center md:space-x-6' 
    : 'block'
  
  const imageClass = size === 'large' 
    ? 'md:w-1/2 h-64 md:h-80' 
    : 'w-full h-48'
  
  const contentClass = size === 'large' 
    ? 'md:w-1/2 mt-4 md:mt-0' 
    : 'mt-4'

  return (
    <article className={`bg-white border-b border-gray-200 pb-8 mb-8 hover:opacity-80 transition-opacity duration-200 ${cardClass}`}>
      {article.thumbnail && (
        <div className={`${imageClass} bg-gray-200 overflow-hidden`}>
          <img 
            src={article.thumbnail} 
            alt={article.title}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
          />
        </div>
      )}
      
      <div className={`p-6 ${contentClass}`}>
        <h2 className={`font-bold text-gray-900 mb-3 leading-tight font-heading ${size === 'large' ? 'text-2xl' : 'text-xl'}`}>
          <Link 
            to={`/article/${article.id}`}
            className="hover:text-gray-700 transition-colors duration-200"
          >
            {article.title}
          </Link>
        </h2>
        
        <p className="text-gray-600 mb-4 line-clamp-3">
          {article.excerpt}
        </p>
        
        <div className="flex items-center text-sm text-gray-500">
          <time dateTime={article.date}>{new Date(article.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</time>
          <span className="mx-2">•</span>
          <span>{article.readingTime}</span>
          {article.tags && article.tags.length > 0 && (
            <>
              <span className="mx-2">•</span>
              <span>{article.tags[0]}</span>
            </>
          )}
        </div>
      </div>
    </article>
  )
}

export default BlogCard