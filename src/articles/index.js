// Articles Registry
// This file manages all blog articles as JSX components

import WhatIsDocker, { articleMeta as dockerMeta } from './WhatIsDocker.jsx';

// Registry of all articles
export const articlesRegistry = {
  'what-is-docker': {
    component: WhatIsDocker,
    meta: dockerMeta
  }
};

// Get all articles metadata
export const getAllArticles = () => {
  return Object.values(articlesRegistry).map(article => article.meta);
};

// Get article by ID
export const getArticleById = (id) => {
  return articlesRegistry[id] || null;
};

// Get featured articles
export const getFeaturedArticles = (limit = 3) => {
  const allArticles = getAllArticles();
  // Sort by date (newest first) and take the limit
  return allArticles
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, limit);
};

// Search articles
export const searchArticles = (query) => {
  const allArticles = getAllArticles();
  const searchTerm = query.toLowerCase();
  
  return allArticles.filter(article => 
    article.title.toLowerCase().includes(searchTerm) ||
    article.excerpt.toLowerCase().includes(searchTerm) ||
    article.tags.some(tag => tag.toLowerCase().includes(searchTerm))
  );
};

export default articlesRegistry;