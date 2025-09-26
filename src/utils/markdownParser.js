import matter from 'gray-matter';

/**
 * Markdown Parser Utility
 * Handles parsing of markdown files and extracting metadata
 */

export class MarkdownParser {
  constructor() {
    this.articlesCache = new Map();
  }

  /**
   * Parse markdown content and extract frontmatter
   */
  parseMarkdown(content) {
    const { data, content: markdownContent } = matter(content);
    return {
      frontmatter: data,
      content: markdownContent
    };
  }

  /**
   * Extract article metadata from markdown content
   */
  extractArticleData(content, filename) {
    const { frontmatter, content: markdownContent } = this.parseMarkdown(content);
    
    // Extract date and title from filename (format: YYYY-MM-DD-title-slug.md)
    const filenameMatch = filename.match(/^(\d{4}-\d{2}-\d{2})-(.+)\.md$/);
    const dateFromFilename = filenameMatch ? filenameMatch[1] : null;
    const slugFromFilename = filenameMatch ? filenameMatch[2] : filename.replace('.md', '');

    // Extract title from content (first # heading)
    const titleMatch = markdownContent.match(/^#\s+(.+)$/m);
    const titleFromContent = titleMatch ? titleMatch[1] : '';

    // Extract thumbnail (first image in content)
    const imageMatch = markdownContent.match(/!\[.*?\]\((.*?)\)/);
    const thumbnail = imageMatch ? imageMatch[1] : null;

    // Extract excerpt (first paragraph after title and image)
    const contentAfterTitle = markdownContent.replace(/^#\s+.+$/m, '').trim();
    const contentAfterImage = thumbnail ? 
      contentAfterTitle.replace(/!\[.*?\]\(.*?\)/, '').trim() : 
      contentAfterTitle;
    
    const excerptMatch = contentAfterImage.match(/^(.+?)(?:\n\n|\n##)/s);
    const excerpt = excerptMatch ? 
      excerptMatch[1].replace(/\n/g, ' ').trim().substring(0, 200) + '...' : 
      '';

    // Calculate reading time (average 200 words per minute)
    const wordCount = markdownContent.split(/\s+/).length;
    const readingTime = Math.ceil(wordCount / 200);

    // Extract categories/tags from content or frontmatter
    const categories = frontmatter.categories || frontmatter.tags || ['General'];

    return {
      slug: slugFromFilename,
      title: frontmatter.title || titleFromContent || 'Untitled',
      excerpt: frontmatter.excerpt || excerpt,
      thumbnail: frontmatter.thumbnail || thumbnail,
      date: frontmatter.date || dateFromFilename || new Date().toISOString().split('T')[0],
      author: frontmatter.author || 'Anonymous',
      categories: Array.isArray(categories) ? categories : [categories],
      readingTime: frontmatter.readingTime || `${readingTime} min read`,
      content: markdownContent,
      frontmatter
    };
  }

  /**
   * Load all articles from the articles directory
   */
  async loadAllArticles() {
    try {
      // Import the articles API
      const { articlesAPI } = await import('./articlesAPI.js')
      const articlesList = await articlesAPI.getArticlesList()

      const articles = []

      for (const articleInfo of articlesList) {
        try {
          const content = await articlesAPI.fetchArticleContent(articleInfo.filename)
          if (content) {
            const articleData = this.extractArticleData(content, articleInfo.filename)
            articles.push(articleData)
          }
        } catch (error) {
          console.warn(`Failed to load article: ${articleInfo.filename}`, error)
          // Add a fallback article for development
          articles.push(this.createFallbackArticle(articleInfo))
        }
      }

      // Sort articles by date (newest first)
      articles.sort((a, b) => new Date(b.date) - new Date(a.date))

      return articles
    } catch (error) {
      console.error('Failed to load articles:', error)
      // Return some sample articles for development
      return this.getFallbackArticles()
    }
  }

  /**
   * Create a fallback article for development
   */
  createFallbackArticle(articleInfo) {
    const titles = {
      'getting-started-with-react': 'Getting Started with React: A Modern Approach',
      'building-with-vite': 'Building Modern Web Applications with Vite',
      'mastering-tailwind-css': 'Mastering Tailwind CSS: Utility-First Styling'
    }

    const excerpts = {
      'getting-started-with-react': 'React has revolutionized the way we build user interfaces. In this comprehensive guide, we\'ll explore the fundamentals of React and modern development practices.',
      'building-with-vite': 'Vite has emerged as a game-changing build tool for modern web development. Let\'s explore why it\'s becoming the go-to choice for developers.',
      'mastering-tailwind-css': 'Tailwind CSS has revolutionized how we approach styling in web development. Let\'s dive deep into this utility-first framework.'
    }

    const slug = articleInfo.slug || articleInfo.filename.replace('.md', '')
    
    return {
      slug,
      title: titles[slug] || `Article: ${slug.replace(/-/g, ' ')}`,
      excerpt: excerpts[slug] || 'This is a sample article excerpt for development purposes.',
      thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=400&fit=crop',
      date: articleInfo.date || '2024-01-15',
      author: 'Development Team',
      categories: ['Development'],
      readingTime: '5 min read',
      content: `# ${titles[slug] || 'Sample Article'}\n\nThis is a fallback article for development purposes.\n\n## Content Loading\n\nThe actual markdown content will be loaded from the articles directory in production.`,
      frontmatter: {}
    }
  }

  /**
   * Get fallback articles for development
   */
  getFallbackArticles() {
    return [
      {
        slug: 'getting-started-with-react',
        title: 'Getting Started with React: A Modern Approach',
        excerpt: 'React has revolutionized the way we build user interfaces. In this comprehensive guide, we\'ll explore the fundamentals of React and modern development practices.',
        thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=400&fit=crop',
        date: '2024-01-15',
        author: 'Development Team',
        categories: ['React', 'JavaScript'],
        readingTime: '5 min read',
        content: `# Getting Started with React: A Modern Approach

![React Hero Image](https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=400&fit=crop)

React has revolutionized the way we build user interfaces. In this comprehensive guide, we'll explore the fundamentals of React and how to get started with modern development practices.

## What is React?

React is a JavaScript library for building user interfaces, particularly web applications. It's maintained by Facebook and has become one of the most popular frontend frameworks.

> "React makes it painless to create interactive UIs. Design simple views for each state in your application, and React will efficiently update and render just the right components when your data changes." - React Documentation

## Key Concepts

### Components

React applications are built using components - reusable pieces of UI that can manage their own state and lifecycle.

\`\`\`jsx
function Welcome(props) {
  return <h1>Hello, {props.name}!</h1>;
}

function App() {
  return (
    <div>
      <Welcome name="Sara" />
      <Welcome name="Cahal" />
      <Welcome name="Edite" />
    </div>
  );
}
\`\`\`

### JSX Syntax

JSX allows you to write HTML-like syntax in your JavaScript code:

\`\`\`jsx
const element = <h1>Hello, world!</h1>;
\`\`\`

## Getting Started

1. **Create a new React app**
   \`\`\`bash
   npx create-react-app my-app
   cd my-app
   npm start
   \`\`\`

2. **Install additional dependencies**
   \`\`\`bash
   npm install react-router-dom axios
   \`\`\`

3. **Start building your components**

## Conclusion

React provides a powerful foundation for building modern web applications. With its component-based architecture and rich ecosystem, it's an excellent choice for developers of all levels.

---

*Published on January 15, 2024 | 5 min read*`,
        frontmatter: {}
      },
      {
        slug: 'building-with-vite',
        title: 'Building Modern Web Applications with Vite',
        excerpt: 'Vite has emerged as a game-changing build tool for modern web development. Let\'s explore why it\'s becoming the go-to choice for developers.',
        thumbnail: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=800&h=400&fit=crop',
        date: '2024-02-10',
        author: 'Development Team',
        categories: ['Build Tools', 'JavaScript'],
        readingTime: '7 min read',
        content: `# Building Modern Web Applications with Vite

![Vite Build Tool](https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=800&h=400&fit=crop)

Vite has emerged as a game-changing build tool for modern web development. Let's explore why it's becoming the go-to choice for developers worldwide.

## Why Vite?

Vite (French word for "quick") is a build tool that aims to provide a faster and leaner development experience for modern web projects.

### Lightning Fast Development

\`\`\`javascript
// vite.config.js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    open: true
  }
})
\`\`\`

## Key Features

### 1. Instant Server Start
No bundling required in development mode - Vite serves your code via native ES modules.

### 2. Hot Module Replacement (HMR)
Lightning-fast updates that preserve application state.

### 3. Rich Plugin Ecosystem

\`\`\`bash
# Popular Vite plugins
npm install @vitejs/plugin-react
npm install vite-plugin-eslint
npm install vite-plugin-pwa
\`\`\`

## Getting Started

1. **Create a new Vite project**
   \`\`\`bash
   npm create vite@latest my-app -- --template react
   cd my-app
   npm install
   npm run dev
   \`\`\`

2. **Build for production**
   \`\`\`bash
   npm run build
   \`\`\`

## Conclusion

Vite represents the future of build tooling - fast, efficient, and developer-friendly.

---

*Published on February 10, 2024 | 7 min read*`,
        frontmatter: {}
      },
      {
        slug: 'mastering-tailwind-css',
        title: 'Mastering Tailwind CSS: Utility-First Styling',
        excerpt: 'Tailwind CSS has revolutionized how we approach styling in web development. Let\'s dive deep into this utility-first framework.',
        thumbnail: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=400&fit=crop',
        date: '2024-03-05',
        author: 'Development Team',
        categories: ['CSS', 'Styling'],
        readingTime: '8 min read',
        content: `# Mastering Tailwind CSS: Utility-First Styling

![Tailwind CSS Hero](https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=400&fit=crop)

Tailwind CSS has revolutionized how we approach styling in web development. Let's dive deep into this utility-first framework and discover why it's changing the game.

## The Utility-First Philosophy

Instead of writing custom CSS, Tailwind provides low-level utility classes to build completely custom designs.

\`\`\`html
<!-- Traditional CSS approach -->
<div class="chat-notification">
  <div class="chat-notification-logo-wrapper">
    <img class="chat-notification-logo" src="/img/logo.svg" alt="ChitChat Logo">
  </div>
  <div class="chat-notification-content">
    <h4 class="chat-notification-title">ChitChat</h4>
    <p class="chat-notification-message">You have a new message!</p>
  </div>
</div>

<!-- Tailwind CSS approach -->
<div class="p-6 max-w-sm mx-auto bg-white rounded-xl shadow-lg flex items-center space-x-4">
  <div class="shrink-0">
    <img class="h-12 w-12" src="/img/logo.svg" alt="ChitChat Logo">
  </div>
  <div>
    <div class="text-xl font-medium text-black">ChitChat</div>
    <p class="text-slate-500">You have a new message!</p>
  </div>
</div>
\`\`\`

## Core Concepts

### 1. Responsive Design

\`\`\`html
<!-- Responsive classes -->
<div class="text-base lg:text-lg xl:text-xl">
  Responsive text sizing
</div>
\`\`\`

### 2. State Variants

\`\`\`html
<!-- Hover, focus, and other states -->
<button class="bg-blue-500 hover:bg-blue-700 focus:ring-4 focus:ring-blue-300 text-white font-bold py-2 px-4 rounded">
  Interactive Button
</button>
\`\`\`

> **Design System**: Tailwind makes it easy to maintain consistent design systems across large applications.

## Conclusion

Tailwind CSS offers unparalleled flexibility and developer experience. Once you embrace the utility-first approach, you'll wonder how you ever built interfaces without it.

---

*Published on March 5, 2024 | 8 min read*`,
        frontmatter: {}
      }
    ]
  }

  /**
   * Load a single article by slug
   */
  async loadArticle(slug) {
    if (this.articlesCache.has(slug)) {
      return this.articlesCache.get(slug)
    }

    try {
      // Import the articles API
      const { articlesAPI } = await import('./articlesAPI.js')
      
      const content = await articlesAPI.getArticle(slug)
      
      if (content) {
        const matchingFile = articlesAPI.findArticleBySlug(slug)
        const articleData = this.extractArticleData(content, matchingFile)
        this.articlesCache.set(slug, articleData)
        return articleData
      }
      
      // Return a fallback article for development
      const fallbackArticles = this.getFallbackArticles()
      const fallbackArticle = fallbackArticles.find(article => article.slug === slug)
      
      if (fallbackArticle) {
        this.articlesCache.set(slug, fallbackArticle)
        return fallbackArticle
      }
      
      throw new Error(`Article not found: ${slug}`)
    } catch (error) {
      console.error(`Failed to load article ${slug}:`, error)
      
      // Try one more time with fallback articles
      const fallbackArticles = this.getFallbackArticles()
      const fallbackArticle = fallbackArticles.find(article => article.slug === slug)
      
      if (fallbackArticle) {
        this.articlesCache.set(slug, fallbackArticle)
        return fallbackArticle
      }
      
      return null
    }
  }

  /**
   * Get articles by category
   */
  async getArticlesByCategory(category) {
    const allArticles = await this.loadAllArticles();
    return allArticles.filter(article => 
      article.categories.some(cat => 
        cat.toLowerCase() === category.toLowerCase()
      )
    );
  }

  /**
   * Search articles by query
   */
  async searchArticles(query) {
    const allArticles = await this.loadAllArticles();
    const searchTerm = query.toLowerCase();

    return allArticles.filter(article => 
      article.title.toLowerCase().includes(searchTerm) ||
      article.excerpt.toLowerCase().includes(searchTerm) ||
      article.categories.some(cat => cat.toLowerCase().includes(searchTerm))
    );
  }

  /**
   * Get featured articles (you can customize this logic)
   */
  async getFeaturedArticles(limit = 3) {
    const allArticles = await this.loadAllArticles();
    return allArticles.slice(0, limit);
  }

  /**
   * Get recent articles
   */
  async getRecentArticles(limit = 5) {
    const allArticles = await this.loadAllArticles();
    return allArticles.slice(0, limit);
  }

  /**
   * Clear cache
   */
  clearCache() {
    this.articlesCache.clear();
  }
}

// Create a singleton instance
export const markdownParser = new MarkdownParser();

// Utility functions for common operations
export const formatDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};

export const slugify = (text) => {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
};

export const generateArticleUrl = (date, title) => {
  const formattedDate = date.split('T')[0]; // Get YYYY-MM-DD format
  const slug = slugify(title);
  return `${formattedDate}-${slug}`;
};