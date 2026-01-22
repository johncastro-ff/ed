import { useEffect, useRef, useState } from 'react'

interface HtmlPageProps {
  htmlPath: string
  title: string
}

export default function HtmlPage({ htmlPath, title }: HtmlPageProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    setIsLoading(true)
    setError(null)
    
    // Try with full URL first, fallback to relative path
    const fullUrl = `${window.location.origin}${htmlPath}`
    console.log('Fetching:', fullUrl)
    
    fetch(fullUrl, { 
      method: 'GET',
      headers: { 'Accept': 'text/html' }
    })
      .then(res => {
        console.log('Response status:', res.status)
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        return res.text()
      })
      .then(html => {
        console.log('HTML loaded, length:', html.length)
        if (containerRef.current) {
          containerRef.current.innerHTML = html
          setIsLoading(false)
        }
      })
      .catch(err => {
        console.error(`Failed to load ${fullUrl}:`, err)
        setError(`Failed to load: ${err.message}`)
        setIsLoading(false)
      })
  }, [htmlPath])

  if (error) return <div style={{ padding: '20px', color: 'red' }}>{error}</div>
  if (isLoading) return <div style={{ padding: '20px' }}>Loading...</div>
  
  return <div ref={containerRef} />
}
