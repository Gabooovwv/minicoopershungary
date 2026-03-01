'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState, useEffect } from 'react'
import { FileText, Calendar, User, Tag } from 'lucide-react'
import { directusAPI, Post } from '@/lib/directus'

export default function BlogPage() {
  const [posts, setPosts] = useState<Post[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setLoading(true)
        const response = await directusAPI.getPosts()
        console.log('Directus response:', response)
        console.log('Posts data:', response.data)
        
        if (response.data && response.data.length > 0) {
          response.data.forEach((post, index) => {
            console.log(`Post ${index + 1}:`, {
              id: post.id,
              title: post.title,
              featured_image: post.featured_image,
              imageUrl: directusAPI.getFileUrl(post.featured_image)
            })
          })
        }
        
        setPosts(response.data || [])
      } catch (err) {
        console.error('Error fetching posts:', err)
        setError('Hiba történt a blog bejegyzések betöltése közben.')
      } finally {
        setLoading(false)
      }
    }

    fetchPosts()
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-mini-green mx-auto mb-4"></div>
          <p className="text-gray-600">Blog bejegyzések betöltése...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 mb-4">{error}</p>
          <button 
            onClick={() => window.location.reload()} 
            className="px-4 py-2 bg-mini-green text-white rounded-lg hover:bg-green-700"
          >
            Újrapróbálkozás
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Blog
          </h1>
          <p className="text-lg text-gray-600">
            Mini Cooper élmények, tapasztalatok és hírek
          </p>
        </div>
      </div>

      {/* Blog Posts List */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {posts.length === 0 ? (
          <div className="text-center py-12">
            <FileText className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Még nincsenek blog bejegyzések
            </h3>
            <p className="text-gray-600">
              Hamarosan érkeznek az első Mini Cooper témájú cikkek.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post) => {
              const imageUrl = directusAPI.getFileUrl(post.featured_image)
              console.log(`Rendering post ${post.id}:`, { featured_image: post.featured_image, imageUrl })
              
              return (
                <article
                  key={post.id}
                  className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
                >
                  {post.featured_image && (
                    <div className="h-48 bg-gray-200 relative">
                      {/* Use regular img tag for external Directus images since they might not be accessible */}
                      <img
                        src={imageUrl || '/images/hero.png'}
                        alt={post.title}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          console.error('Image failed to load:', imageUrl)
                          e.currentTarget.src = '/images/hero.png'
                        }}
                      />
                    </div>
                  )}
                  <div className="p-6">
                    <h2 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">
                      <Link
                        href={`/blog/${post.slug || post.id}`}
                        className="hover:text-mini-green transition-colors duration-200"
                      >
                        {post.title}
                      </Link>
                    </h2>
                    {post.excerpt && (
                      <p className="text-gray-600 mb-4 line-clamp-3">
                        {post.excerpt}
                      </p>
                    )}
                    <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                      <div className="flex items-center space-x-2">
                        <User className="w-4 h-4" />
                        <span>
                          {post.author?.first_name} {post.author?.last_name}
                        </span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Calendar className="w-4 h-4" />
                        <span>
                          {new Date(post.date_created).toLocaleDateString('hu-HU')}
                        </span>
                      </div>
                    </div>
                    {post.tags && post.tags.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {post.tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-1 bg-mini-green text-white text-xs rounded-full flex items-center space-x-1"
                          >
                            <Tag className="w-3 h-3" />
                            <span>{tag}</span>
                          </span>
                        ))}
                        {post.tags.length > 3 && (
                          <span className="px-2 py-1 bg-gray-200 text-gray-600 text-xs rounded-full">
                            +{post.tags.length - 3}
                          </span>
                        )}
                      </div>
                    )}
                    <div className="mt-4">
                      <Link
                        href={`/blog/${post.slug || post.id}`}
                        className="inline-flex items-center text-mini-green hover:text-green-700 font-medium"
                      >
                        Tovább olvasom
                        <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </Link>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
} 