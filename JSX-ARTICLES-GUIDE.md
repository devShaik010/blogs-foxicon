# Adding New JSX Articles - Quick Guide

This blog now uses JSX components for articles instead of markdown files. Here's how to add new articles:

## Step 1: Create Article Component

Create a new JSX file in `src/articles/` directory:

```jsx
// src/articles/YourArticleName.jsx
import React from 'react';

const YourArticleName = () => {
  return (
    <article className="max-w-4xl mx-auto px-4 py-8">
      {/* Article Header */}
      <header className="mb-8">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 font-lora">
          Your Article Title
        </h1>
        <div className="flex items-center text-gray-600 text-sm mb-6">
          <span className="mr-4">October 01, 2024</span>
          <span className="mr-4">•</span>
          <span className="mr-4">8 min read</span>
          <span className="mr-4">•</span>
          <span>Technology, Web Development</span>
        </div>
      </header>

      {/* Hero Image (optional) */}
      <div className="mb-8">
        <img 
          src="/your-image.png" 
          alt="Article Hero"
          className="w-full h-64 md:h-96 object-cover rounded-lg shadow-lg"
        />
      </div>

      {/* Your Article Content */}
      <div className="prose prose-lg max-w-none">
        <p className="text-lg text-gray-700 mb-6 leading-relaxed">
          Your article content goes here...
        </p>
        
        <h2 className="text-3xl font-bold text-gray-900 mb-6 font-lora">Section Title</h2>
        
        <p className="text-lg text-gray-700 mb-6 leading-relaxed">
          More content...
        </p>
      </div>
    </article>
  );
};

// Article metadata (REQUIRED)
export const articleMeta = {
  id: 'your-article-slug',          // Unique ID for URL
  title: 'Your Article Title',
  excerpt: 'Brief description of your article...',
  date: '2024-10-01',              // YYYY-MM-DD format
  author: 'Your Name',
  tags: ['Technology', 'Web Dev'],  // Array of tags
  thumbnail: '/your-image.png',     // Optional image
  readingTime: '8 min read'
};

export default YourArticleName;
```

## Step 2: Register Article

Add your article to `src/articles/index.js`:

```javascript
// Import your new article
import YourArticleName, { articleMeta as yourMeta } from './YourArticleName.jsx';

// Add to registry
export const articlesRegistry = {
  'what-is-docker': {
    component: WhatIsDocker,
    meta: dockerMeta
  },
  // Add your new article here
  'your-article-slug': {
    component: YourArticleName,
    meta: yourMeta
  }
};
```

## Step 3: That's It!

Your article will automatically appear on:
- Homepage (latest articles)
- Search results
- Direct URL: `/article/your-article-slug`

## Styling Tips

Use these CSS classes for consistent serif typography:

- **Headings**: `font-heading` for elegant serif headings (Playfair Display)
- **Body text**: `font-body` or default for beautiful serif body text (Crimson Text)
- **Sections**: Use colored background boxes with `bg-blue-50 p-6 rounded-lg`
- **Code blocks**: Use `bg-gray-50 p-6 rounded-lg` for code examples
- **Quotes**: Use `border-l-4 border-blue-500 pl-6` for callouts

## Typography Stack

- **Headings**: Playfair Display → Georgia → serif
- **Body**: Crimson Text → Georgia → serif
- **Fallback**: Classic serif fonts for maximum compatibility

## Benefits of JSX Articles

✅ **Rich Interactivity**: Add React components, animations, interactive elements  
✅ **Better Performance**: No markdown parsing at runtime  
✅ **Type Safety**: Full TypeScript support if needed  
✅ **Component Reuse**: Share components between articles  
✅ **Custom Styling**: Complete control over design  
✅ **SEO Friendly**: Proper meta tags and structured data  
✅ **Vercel Ready**: Perfect routing for deployment  

## URL Structure

- Homepage: `/`
- Article: `/article/your-article-slug`
- Legacy redirect: `/post/slug` → `/article/slug`
- 404 page: `/404` for invalid URLs

That's it! Much simpler than the old markdown system! 🚀