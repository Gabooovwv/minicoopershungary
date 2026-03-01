'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState, useEffect } from 'react'
import { useRouter, useParams } from 'next/navigation'
import { FileText, Calendar, User, ArrowLeft, Tag } from 'lucide-react'
import { directusAPI, Post } from '@/lib/directus'

export default function BlogPostPage() {
  const router = useRouter()
  const params = useParams()
  const [selectedPost, setSelectedPost] = useState<Post | null>(null)
  const [allPosts, setAllPosts] = useState<Post[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        const identifier = params.slug as string
        
        let postResponse
        // Try to fetch by ID first, then by slug
        try {
          postResponse = await directusAPI.getPost(identifier)
        } catch (idError) {
          try {
            const slugResponse = await directusAPI.getPostBySlug(identifier)
            if (slugResponse.data && slugResponse.data.length > 0) {
              postResponse = { data: slugResponse.data[0] }
            } else {
              throw new Error('Post not found')
            }
          } catch (slugError) {
            throw new Error('Post not found')
          }
        }
        
        setSelectedPost(postResponse.data)
        
        // Fetch all posts for the sidebar
        const postsResponse = await directusAPI.getPosts()
        setAllPosts(postsResponse.data || [])
      } catch (err) {
        console.error('Error fetching post:', err)
        setError('Hiba történt a blog bejegyzés betöltése közben.')
      } finally {
        setLoading(false)
      }
    }

    if (params.slug) {
      fetchData()
    }
  }, [params.slug])

  const handlePostSelect = (post: Post) => {
    setSelectedPost(post)
    router.push(`/blog/${post.slug || post.id}`)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-mini-green mx-auto mb-4"></div>
          <p className="text-gray-600">Blog bejegyzés betöltése...</p>
        </div>
      </div>
    )
  }

  if (error || !selectedPost) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 mb-4">
            {error || 'A blog bejegyzés nem található.'}
          </p>
          <Link
            href="/blog"
            className="px-4 py-2 bg-mini-green text-white rounded-lg hover:bg-green-700"
          >
            Vissza a bloghoz
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center space-x-4 mb-4">
            <Link
              href="/blog"
              className="text-mini-green hover:text-green-700 flex items-center space-x-1"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Vissza a bloghoz</span>
            </Link>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            {selectedPost.title}
          </h1>
          <div className="flex items-center space-x-4 text-sm text-gray-600">
            <div className="flex items-center space-x-1">
              <User className="w-4 h-4" />
              <span>
                {selectedPost.author?.first_name} {selectedPost.author?.last_name}
              </span>
            </div>
            <div className="flex items-center space-x-1">
              <Calendar className="w-4 h-4" />
              <span>
                {new Date(selectedPost.date_created).toLocaleDateString('hu-HU')}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          {/* Main Article */}
          <div className="lg:col-span-3">
            <article className="bg-white rounded-lg shadow-lg overflow-hidden">
              {selectedPost.featured_image && (
                <div className="h-64 md:h-96 bg-gray-200 relative">
                  {/* Use regular img tag for external Directus images */}
                  <img
                    src={directusAPI.getFileUrl(selectedPost.featured_image) || '/images/hero.png'}
                    alt={selectedPost.title}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      console.error('Image failed to load:', directusAPI.getFileUrl(selectedPost.featured_image))
                      e.currentTarget.src = '/images/hero.png'
                    }}
                  />
                </div>
              )}
              <div className="p-8">
                {selectedPost.tags && selectedPost.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-6">
                    {selectedPost.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 bg-mini-green text-white text-sm rounded-full flex items-center space-x-1"
                      >
                        <Tag className="w-3 h-3" />
                        <span>{tag}</span>
                      </span>
                    ))}
                  </div>
                )}
                <div 
                  className="prose prose-lg max-w-none"
                  dangerouslySetInnerHTML={{ __html: selectedPost.content }}
                />
              </div>
            </article>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                További bejegyzések
              </h3>
              <div className="space-y-4">
                {allPosts
                  .filter(post => post.id !== selectedPost.id)
                  .slice(0, 5)
                  .map((post) => (
                    <article
                      key={post.id}
                      className="border-b border-gray-200 pb-4 last:border-b-0 last:pb-0 cursor-pointer hover:bg-gray-50 p-2 rounded transition-colors duration-200"
                      onClick={() => handlePostSelect(post)}
                    >
                      {post.featured_image && (
                        <div className="h-24 bg-gray-200 rounded mb-2 relative">
                          {/* Use regular img tag for external Directus images */}
                          <img
                            src={directusAPI.getFileUrl(post.featured_image) || '/images/hero.png'}
                            alt={post.title}
                            className="w-full h-full object-cover rounded"
                            onError={(e) => {
                              console.error('Image failed to load:', directusAPI.getFileUrl(post.featured_image))
                              e.currentTarget.src = '/images/hero.png'
                            }}
                          />
                        </div>
                      )}
                      <h4 className="text-sm font-semibold text-gray-900 mb-1 line-clamp-2">
                        {post.title}
                      </h4>
                      <div className="flex items-center justify-between text-xs text-gray-500">
                        <span>
                          {post.author?.first_name} {post.author?.last_name}
                        </span>
                        <span>
                          {new Date(post.date_created).toLocaleDateString('hu-HU')}
                        </span>
                      </div>
                    </article>
                  ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
} 