import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"
import { useEffect, useState } from "react"

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs))
}

// Utility function to check if we're on the client side
export function isClient() {
    return typeof window !== 'undefined'
}

// Utility function to clean up browser extension attributes
export function cleanupBrowserExtensions() {
    if (!isClient()) return

    // Remove common browser extension attributes that cause hydration warnings
    const extensionAttributes = [
        'cz-shortcut-listen',
        'data-extension',
        'data-browser-extension'
    ]

    extensionAttributes.forEach(attr => {
        const elements = document.querySelectorAll(`[${attr}]`)
        elements.forEach(element => {
            element.removeAttribute(attr)
        })
    })
}

// Utility function to safely handle hydration mismatches
export function safeHydration<T>(serverValue: T, clientValue: T): T {
    if (!isClient()) {
        return serverValue
    }
    return clientValue
}

// Custom hook for handling hydration issues
export function useHydration() {
    const [isHydrated, setIsHydrated] = useState(false)

    useEffect(() => {
        setIsHydrated(true)
        
        // Clean up browser extensions on hydration
        cleanupBrowserExtensions()
        
        // Set up observer for future cleanup
        const observer = new MutationObserver(cleanupBrowserExtensions)
        observer.observe(document.body, {
            attributes: true,
            attributeFilter: ['cz-shortcut-listen', 'data-extension', 'data-browser-extension'],
            subtree: true
        })

        return () => {
            observer.disconnect()
        }
    }, [])

    return { isHydrated }
} 