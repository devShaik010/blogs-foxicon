import React from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { getArticleById } from '../articles';

const ArticlePage = () => {
  const { id } = useParams();
  const article = getArticleById(id);

  // If article doesn't exist, redirect to 404
  if (!article) {
    return <Navigate to="/404" replace />;
  }

  const { component: ArticleComponent, meta } = article;

  return (
    <div className="bg-white">
      {/* SEO Meta Tags */}
      <title>{meta.title} | Foxicon Blog</title>
      <meta name="description" content={meta.excerpt} />
      <meta name="keywords" content={meta.tags.join(', ')} />
      
      {/* Article Component */}
      <ArticleComponent />
      
      {/* Social Sharing */}
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="border-t border-gray-200 pt-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Share this article</h3>
          <div className="flex space-x-4">
            <a
              href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(meta.title)}&url=${encodeURIComponent(window.location.href)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors"
            >
              <span>🐦</span>
              <span>Tweet</span>
            </a>
            
            <a
              href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location.href)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-blue-700 hover:bg-blue-800 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors"
            >
              <span>💼</span>
              <span>LinkedIn</span>
            </a>
            
            <button
              onClick={() => {
                navigator.clipboard.writeText(window.location.href);
                alert('Link copied to clipboard!');
              }}
              className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors"
            >
              <span>🔗</span>
              <span>Copy Link</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArticlePage;