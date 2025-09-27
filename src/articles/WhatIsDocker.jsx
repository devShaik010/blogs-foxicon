import React from 'react';

const WhatIsDocker = () => {
  return (
    <article className="max-w-4xl mx-auto px-4 py-8">
      {/* Article Header */}
      <header className="mb-8">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 font-heading">
          What is Docker? 🚢
        </h1>
        <div className="flex items-center text-gray-600 text-sm mb-6">
          <span className="mr-4">September 27, 2024</span>
          <span className="mr-4">•</span>
          <span className="mr-4">5 min read</span>
          <span className="mr-4">•</span>
          <span>DevOps, Containers</span>
        </div>
      </header>

      {/* Hero Image */}
      <div className="mb-8">
        <img 
          src="/what-is-docker.png" 
          alt="Docker Containers"
          className="w-full h-64 md:h-96 object-cover rounded-lg shadow-lg"
        />
      </div>

      {/* Article Content */}
      <div className="prose prose-lg max-w-none">
        <p className="text-lg text-gray-700 mb-6 leading-relaxed">
          In today's tech world, software is built and deployed faster than ever. But developers often face a common problem:
          <strong> "It works on my machine, but not on yours."</strong>
        </p>

        <p className="text-lg text-gray-700 mb-6 leading-relaxed">
          That's where Docker comes in.
        </p>

        <p className="text-lg text-gray-700 mb-8 leading-relaxed">
          Docker is an open-source platform that allows you to package, ship, and run applications in containers. 
          Simply put, Docker makes sure your app runs the same way everywhere — whether it's on your laptop, a server, or the cloud.
        </p>

        <h2 className="text-3xl font-bold text-gray-900 mb-6 font-heading">🐳 Why Docker?</h2>
        
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="bg-blue-50 p-6 rounded-lg">
            <h3 className="text-xl font-semibold text-blue-900 mb-3">Consistency</h3>
            <p className="text-gray-700">No more environment issues. If it works in Docker, it works anywhere.</p>
          </div>
          
          <div className="bg-green-50 p-6 rounded-lg">
            <h3 className="text-xl font-semibold text-green-900 mb-3">Portability</h3>
            <p className="text-gray-700">Build once, run anywhere — local machine, staging, or production.</p>
          </div>
          
          <div className="bg-purple-50 p-6 rounded-lg">
            <h3 className="text-xl font-semibold text-purple-900 mb-3">Efficiency</h3>
            <p className="text-gray-700">Containers are lightweight compared to virtual machines.</p>
          </div>
          
          <div className="bg-orange-50 p-6 rounded-lg">
            <h3 className="text-xl font-semibold text-orange-900 mb-3">Scalability</h3>
            <p className="text-gray-700">Perfect for modern microservices and cloud-native apps.</p>
          </div>
        </div>

        <h2 className="text-3xl font-bold text-gray-900 mb-6 font-heading">🔑 Core Components of Docker</h2>

        <div className="space-y-6 mb-8">
          <div className="border-l-4 border-blue-500 pl-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Docker Engine</h3>
            <p className="text-gray-700">The heart of Docker. It runs and manages containers.</p>
          </div>

          <div className="border-l-4 border-green-500 pl-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Images</h3>
            <p className="text-gray-700">Think of images as blueprints. They contain everything your app needs: code, libraries, dependencies.</p>
          </div>

          <div className="border-l-4 border-purple-500 pl-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Containers</h3>
            <p className="text-gray-700">A running instance of an image. Containers are isolated but share the host system's OS, making them fast and lightweight.</p>
          </div>

          <div className="border-l-4 border-orange-500 pl-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Docker Hub</h3>
            <p className="text-gray-700">A public registry where developers share images. You can pull pre-built images (like python, mysql, nginx) instead of starting from scratch.</p>
          </div>

          <div className="border-l-4 border-red-500 pl-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Dockerfile</h3>
            <p className="text-gray-700">A text file with instructions to build your image. It defines what goes inside your container.</p>
          </div>
        </div>

        <h2 className="text-3xl font-bold text-gray-900 mb-6 font-heading">🖥 Example Workflow</h2>

        <div className="bg-gray-50 p-6 rounded-lg mb-8">
          <ol className="list-decimal list-inside space-y-3 text-gray-700">
            <li>Write your app (say a Python web app).</li>
            <li>Create a Dockerfile to define dependencies.</li>
            <li>Build an image using the Dockerfile.</li>
            <li>Run the image as a container.</li>
            <li>Share the image via Docker Hub or deploy it on servers/cloud.</li>
          </ol>
        </div>

        <h2 className="text-3xl font-bold text-gray-900 mb-6 font-heading">🌍 Real-World Uses of Docker</h2>

        <ul className="list-disc list-inside space-y-2 text-gray-700 mb-8">
          <li>Running microservices</li>
          <li>Deploying web apps consistently</li>
          <li>Setting up test environments quickly</li>
          <li>Scaling applications in cloud platforms like AWS, Azure, or GCP</li>
        </ul>

        <h2 className="text-3xl font-bold text-gray-900 mb-6 font-heading">✨ Final Thoughts</h2>

        <p className="text-lg text-gray-700 mb-6 leading-relaxed">
          Docker has become a must-know tool for modern developers and DevOps engineers. It bridges the gap between code and deployment, 
          making applications easier to build, share, and scale.
        </p>

        <div className="bg-blue-100 border-l-4 border-blue-500 p-6 mb-8">
          <p className="text-lg font-semibold text-blue-900 mb-2">
            In short: <strong>Docker = Code + Dependencies + Portability</strong> 🚀
          </p>
        </div>

        <p className="text-lg text-gray-700 leading-relaxed">
          👉 Next time you hear <em>"But it works on my machine!"</em> — just smile and say: <strong>"Let's Dockerize it."</strong>
        </p>
      </div>

      {/* Article Footer */}
      <footer className="mt-12 pt-8 border-t border-gray-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <span className="text-sm text-gray-500">Tags:</span>
            <div className="flex space-x-2">
              <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">Docker</span>
              <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">DevOps</span>
              <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm">Containers</span>
            </div>
          </div>
        </div>
      </footer>
    </article>
  );
};

// Article metadata for the blog system
export const articleMeta = {
  id: 'what-is-docker',
  title: 'What is Docker? 🚢',
  excerpt: 'In today\'s tech world, software is built and deployed faster than ever. But developers often face a common problem: "It works on my machine, but not on yours." That\'s where Docker comes in.',
  date: '2024-09-27',
  author: 'Tech Writer',
  tags: ['Docker', 'DevOps', 'Containers'],
  thumbnail: '/what-is-docker.png',
  readingTime: '5 min read'
};

export default WhatIsDocker;