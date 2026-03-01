'use client'

import { useEffect, useState } from 'react'
import { cleanupBrowserExtensions } from '@/lib/utils'

interface ClientWrapperProps {
  children: React.ReactNode
}

export default function ClientWrapper({ children }: ClientWrapperProps) {
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
    
    // Clean up browser extension attributes
    const cleanupExtensions = () => {
      cleanupBrowserExtensions()
    }

    // Run cleanup after a short delay to ensure DOM is ready
    const timeoutId = setTimeout(cleanupExtensions, 100)
    
    // Also run cleanup on DOM changes
    const observer = new MutationObserver(cleanupExtensions)
    observer.observe(document.body, {
      attributes: true,
      attributeFilter: ['cz-shortcut-listen', 'data-extension', 'data-browser-extension'],
      subtree: true
    })

    return () => {
      clearTimeout(timeoutId)
      observer.disconnect()
    }
  }, [])

  // Show a loading state or skeleton while client-side hydration is happening
  if (!isClient) {
    return (
      <div className="min-h-screen flex flex-col">
        <div className="bg-white shadow-lg border-b-2 border-mini-green">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="flex-shrink-0">
                <div className="flex items-center space-x-2">
                  <div className="w-10 h-10 bg-mini-green rounded-full flex items-center justify-center">
                    <div className="w-6 h-6 bg-white rounded"></div>
                  </div>
                  <div className="w-32 h-6 bg-gray-200 rounded"></div>
                </div>
              </div>
              <div className="hidden md:flex space-x-8">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="w-16 h-4 bg-gray-200 rounded"></div>
                ))}
              </div>
            </div>
          </div>
        </div>
        <main className="flex-1">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="space-y-4">
              <div className="w-1/3 h-8 bg-gray-200 rounded"></div>
              <div className="w-1/2 h-4 bg-gray-200 rounded"></div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="bg-white rounded-lg shadow-lg p-6">
                    <div className="w-full h-48 bg-gray-200 rounded mb-4"></div>
                    <div className="w-3/4 h-6 bg-gray-200 rounded mb-2"></div>
                    <div className="w-full h-4 bg-gray-200 rounded mb-2"></div>
                    <div className="w-2/3 h-4 bg-gray-200 rounded"></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>
    )
  }

  return <>{children}</>
} 