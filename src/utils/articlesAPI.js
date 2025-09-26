/**
 * Articles API - Simple service to manage article data
 * This would typically connect to a real API or CMS in production
 */

export class ArticlesAPI {
  constructor() {
    // In production, this would be your API endpoint
    this.baseURL = '/articles'
    this.articlesCache = new Map()
    
    // List of available articles (in production, this would come from your API)
    this.availableArticles = [
      '2024-01-15-getting-started-with-react.md',
      '2024-02-10-building-with-vite.md',
      '2024-03-05-mastering-tailwind-css.md'
    ]
  }

  /**
   * Fetch article content from the public directory
   */
  async fetchArticleContent(filename) {
    try {
      const response = await fetch(`${this.baseURL}/${filename}`)
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      return await response.text()
    } catch (error) {
      console.error(`Failed to fetch article ${filename}:`, error)
      return null
    }
  }

  /**
   * Get list of all available articles
   */
  async getArticlesList() {
    // In production, this would be an API call to get article metadata
    return this.availableArticles.map(filename => {
      const match = filename.match(/^(\d{4}-\d{2}-\d{2})-(.+)\.md$/)
      return {
        filename,
        date: match ? match[1] : null,
        slug: match ? match[2] : filename.replace('.md', '')
      }
    })
  }

  /**
   * Find article filename by slug
   */
  findArticleBySlug(slug) {
    return this.availableArticles.find(filename => 
      filename.includes(slug) || filename.endsWith(`${slug}.md`)
    )
  }

  /**
   * Check if article exists
   */
  async articleExists(slug) {
    const filename = this.findArticleBySlug(slug)
    if (!filename) return false

    try {
      const response = await fetch(`${this.baseURL}/${filename}`, { method: 'HEAD' })
      return response.ok
    } catch {
      return false
    }
  }

  /**
   * Get article content with caching
   */
  async getArticle(slug) {
    if (this.articlesCache.has(slug)) {
      return this.articlesCache.get(slug)
    }

    const filename = this.findArticleBySlug(slug)
    if (!filename) return null

    const content = await this.fetchArticleContent(filename)
    if (content) {
      this.articlesCache.set(slug, content)
    }

    return content
  }

  /**
   * Clear cache
   */
  clearCache() {
    this.articlesCache.clear()
  }

  /**
   * Search articles (simplified - in production would be server-side)
   */
  async searchArticles(query) {
    const allArticles = await this.getArticlesList()
    const searchTerm = query.toLowerCase()
    
    return allArticles.filter(article => 
      article.slug.toLowerCase().includes(searchTerm)
    )
  }
}

// Create singleton instance
export const articlesAPI = new ArticlesAPI()

// Utility functions for article management
export const getArticleUrl = (date, title) => {
  const formattedDate = date.split('T')[0] // Get YYYY-MM-DD format
  const slug = title
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
  return `${formattedDate}-${slug}`
}

export const parseArticleFilename = (filename) => {
  const match = filename.match(/^(\d{4}-\d{2}-\d{2})-(.+)\.md$/)
  if (!match) return null
  
  return {
    date: match[1],
    slug: match[2],
    filename
  }
}

export const formatArticleDate = (dateString) => {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}