/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'serif': ['Crimson Text', 'Playfair Display', 'Georgia', 'Times New Roman', 'serif'],
        'heading': ['Playfair Display', 'Georgia', 'serif'],
        'body': ['Crimson Text', 'Georgia', 'serif'],
        'sans': ['Inter', 'sans-serif'],
      },
      typography: {
        DEFAULT: {
          css: {
            fontFamily: 'Crimson Text, Georgia, serif',
            fontSize: '1.125rem',
            lineHeight: '1.8',
            color: '#374151',
            h1: {
              fontFamily: 'Playfair Display, Georgia, serif',
              fontWeight: '700',
              fontSize: '2.5rem',
              color: '#111827',
              marginBottom: '1rem',
            },
            h2: {
              fontFamily: 'Playfair Display, Georgia, serif',
              fontWeight: '600',
              fontSize: '2rem',
              color: '#111827',
              marginTop: '2rem',
              marginBottom: '1rem',
            },
            h3: {
              fontFamily: 'Lora, serif',
              fontWeight: '600',
              fontSize: '1.5rem',
              color: '#111827',
              marginTop: '1.5rem',
              marginBottom: '0.75rem',
            },
            p: {
              marginBottom: '1.5rem',
            },
            blockquote: {
              borderLeftColor: '#e5e7eb',
              borderLeftWidth: '4px',
              paddingLeft: '1.5rem',
              margin: '2rem 0',
              fontStyle: 'italic',
              color: '#6b7280',
            },
            code: {
              fontFamily: 'Monaco, Menlo, Ubuntu Mono, monospace',
              fontSize: '0.875rem',
              backgroundColor: '#f3f4f6',
              padding: '0.125rem 0.25rem',
              borderRadius: '0.25rem',
            },
            pre: {
              backgroundColor: '#1f2937',
              color: '#f9fafb',
              padding: '1.5rem',
              borderRadius: '0.5rem',
              overflow: 'auto',
              margin: '2rem 0',
            },
            'pre code': {
              backgroundColor: 'transparent',
              padding: '0',
              color: 'inherit',
            },
            ul: {
              listStyleType: 'disc',
              paddingLeft: '1.5rem',
              marginBottom: '1.5rem',
            },
            ol: {
              listStyleType: 'decimal',
              paddingLeft: '1.5rem',
              marginBottom: '1.5rem',
            },
            li: {
              marginBottom: '0.5rem',
            },
          },
        },
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
}