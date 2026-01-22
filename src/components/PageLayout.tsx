import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import Navbar from './Navbar'

interface PageLayoutProps {
  htmlPath: string
}

export default function PageLayout({ htmlPath }: PageLayoutProps) {
  const { loading } = useAuth()
  const [showContent, setShowContent] = useState(false)

  useEffect(() => {
    if (!loading) {
      setShowContent(true)
    }
  }, [loading])

  if (!showContent) {
    return (
      <div style={{ width: '100%', minHeight: '100vh' }}>
        <Navbar />
      </div>
    )
  }

  return (
    <div style={{ width: '100%', minHeight: '100vh', position: 'relative' }}>
      <Navbar />
      <iframe
        src={htmlPath}
        style={{
          position: 'absolute',
          top: '80px',
          left: 0,
          width: '100%',
          height: 'calc(100vh - 80px)',
          border: 'none',
          overflow: 'auto'
        }}
        title="Content"
      />
    </div>
  )
}
