# Foxicon Blog - Markdown-Based Blog System

A modern, responsive blog application built with React, Vite, and Tailwind CSS. Features a complete markdown-based content management system with advanced rendering capabilities.

## ✨ Features

### 📝 Markdown-First Content
- **Pure Markdown**: Write articles in standard markdown format
- **Frontmatter Support**: Add metadata using YAML frontmatter
- **File-based Structure**: Organize articles with date-based naming (`YYYY-MM-DD-title-slug.md`)
- **Auto-parsing**: Automatic extraction of title, excerpt, thumbnail, and metadata

### 🎨 Rich Content Rendering
- **Syntax Highlighting**: Beautiful code blocks with copy functionality
- **Image Zoom**: Click to zoom images with modal overlay
- **Custom Blockquotes**: Styled quote blocks with blue accent
- **Tables**: Responsive table rendering with borders
- **Typography**: Lora font for headings, Inter for body text

### 🚀 Modern Features
- **Social Sharing**: Built-in Twitter, LinkedIn, and copy link functionality
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Loading States**: Smooth loading animations
- **Error Handling**: Graceful error states with helpful messages
- **SEO Friendly**: Proper meta tags and semantic HTML

### 🔍 Content Organization
- **Categories**: Tag-based categorization system
- **Search**: Article search by title, excerpt, and categories
- **Featured Articles**: Highlight important content
- **Reading Time**: Automatic reading time calculation
- **Author Profiles**: Author information and bio sections

## 📁 Project Structure

```
blogs-foxicon/
├── public/
│   └── articles/           # Markdown articles directory
│       ├── 2024-01-15-getting-started-with-react.md
│       ├── 2024-02-10-building-with-vite.md
│       └── 2024-03-05-mastering-tailwind-css.md
├── src/
│   ├── components/
│   │   ├── BlogCard.jsx    # Article card component
│   │   ├── Header.jsx      # Navigation header
│   │   ├── Footer.jsx      # Site footer
│   │   └── MarkdownRenderer.jsx  # Advanced markdown renderer
│   ├── pages/
│   │   ├── HomePage.jsx    # Main landing page
│   │   ├── BlogPost.jsx    # Individual article page
│   │   ├── CategoryPage.jsx # Category listing page
│   │   ├── AuthorPage.jsx  # Author profile page
│   │   └── AboutPage.jsx   # About page
│   ├── utils/
│   │   ├── markdownParser.js  # Markdown processing utilities
│   │   └── articlesAPI.js     # Article data management
│   └── App.jsx
└── README.md
```

## 🛠️ Installation & Setup

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Quick Start

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd blogs-foxicon
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

## 📝 Writing Articles

### Article Format

Create markdown files in the `public/articles/` directory with the naming convention:
```
YYYY-MM-DD-article-title-slug.md
```

### Example Article Structure

```markdown
# Your Article Title

![Hero Image](https://images.unsplash.com/photo-example?w=800&h=400)

Your article introduction and excerpt goes here. This will be automatically extracted for the homepage preview.

## Section Heading

Your content with **bold**, *italic*, and `inline code`.

### Code Blocks with Syntax Highlighting

```javascript
function example() {
  console.log("This code block has syntax highlighting and copy functionality!")
}
```

### Blockquotes

> This is a styled blockquote with blue accent styling.

### Tables

| Feature | Description | Status |
|---------|-------------|--------|
| Markdown | Full support | ✅ |
| Syntax Highlighting | Prism.js integration | ✅ |
| Image Zoom | Click to expand | ✅ |

### Images

![Description](image-url)
*Images automatically get zoom functionality*

---

*Published on January 15, 2024 | 5 min read*
```

### Article Metadata

The system automatically extracts:
- **Title**: First `# heading` in the article
- **Date**: From filename (`YYYY-MM-DD` format)
- **Slug**: From filename (everything after the date)
- **Thumbnail**: First image in the article
- **Excerpt**: First paragraph after title and image
- **Reading Time**: Calculated based on word count
- **Categories**: Can be added via frontmatter (future enhancement)

## 🎨 Customization

### Styling
- **Colors**: Modify `tailwind.config.js` for color scheme
- **Fonts**: Update font imports in `src/index.css`
- **Layout**: Adjust component styles in respective `.jsx` files

### Markdown Rendering
- **Code Themes**: Change in `MarkdownRenderer.jsx`
- **Custom Components**: Add new markdown components in the `markdownComponents` object
- **Styling**: Modify component-specific CSS classes

### Content Management
- **Article Sources**: Update `articlesAPI.js` for different content sources
- **Metadata**: Extend `markdownParser.js` for additional fields
- **Categories**: Customize category logic in parser utilities

## 🔧 Components Reference

### MarkdownRenderer
Advanced markdown renderer with:
- Code block copy buttons
- Image zoom modals
- Social share buttons
- Custom table styling
- Blockquote enhancements

### BlogCard
Reusable article card with:
- Thumbnail display
- Category tags
- Author information
- Reading time
- Responsive sizing

### Navigation
- Responsive header with navigation
- Mobile-friendly menu
- Brand/logo area

## 📱 Responsive Design

The blog is fully responsive with:
- **Mobile**: Single column, touch-friendly interactions
- **Tablet**: Two-column grid, optimized spacing
- **Desktop**: Three-column grid, full feature set

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

### Deploy to Netlify/Vercel
1. Connect your repository
2. Set build command: `npm run build`
3. Set publish directory: `dist`
4. Deploy!

## 🔮 Future Enhancements

- [ ] Full-text search functionality
- [ ] Comment system integration
- [ ] RSS feed generation
- [ ] Newsletter signup integration
- [ ] Dark mode support
- [ ] Progressive Web App (PWA) features
- [ ] Content Management System (CMS) integration
- [ ] SEO optimization improvements
- [ ] Performance analytics
- [ ] Multi-author support

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Add your enhancements
4. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- **React** - UI framework
- **Vite** - Build tool
- **Tailwind CSS** - Styling framework
- **React Markdown** - Markdown rendering
- **Highlight.js** - Syntax highlighting
- **Unsplash** - Sample images

---

**Happy Blogging!** 🎉

For questions or support, please open an issue or contact us at hello@blogs.foxicon.app.