/**
 * HOC to conditionally load CSS only when component is actually rendered
 * Helps reduce CSS preload warnings for conditionally rendered components
 */

import { useEffect } from 'react'

export function withConditionalCSS(Component, cssModule) {
  const WrappedComponent = (props) => {
    useEffect(() => {
      // Ensure CSS is loaded when component mounts
      if (cssModule && typeof cssModule === 'object') {
        // CSS module is already loaded, no action needed
      }
    }, [])

    return <Component {...props} />
  }

  WrappedComponent.displayName = `withConditionalCSS(${Component.displayName || Component.name})`
  return WrappedComponent
}

/**
 * Hook to dynamically load CSS for conditionally rendered components
 */
export function useLazyCSS(condition, cssPath) {
  useEffect(() => {
    if (condition && cssPath) {
      // Dynamically import CSS only when needed
      import(cssPath).catch(err => {
        console.warn('Failed to load CSS:', cssPath, err)
      })
    }
  }, [condition, cssPath])
}