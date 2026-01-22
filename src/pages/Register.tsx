import { useState, useEffect, useRef } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import '../App.css'
import { useAuth } from '../context/AuthContext'

export default function Register() {
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [htmlContent, setHtmlContent] = useState('')
  const containerRef = useRef<HTMLDivElement | null>(null)
  const navigate = useNavigate()
  const { register } = useAuth()

  useEffect(() => {
    fetch('/register2.html')
      .then((res) => res.text())
      .then((html) => setHtmlContent(html))
      .catch((err) => console.error('Failed to load register2.html:', err))
  }, [])

  const handleRegister = async (emailValue: string, passwordValue: string, passwordConfirmValue: string) => {
    setError('')
    setLoading(true)

    try {
      await register({
        email: emailValue,
        username: emailValue.split('@')[0], // Use email prefix as username
        password: passwordValue,
        password_confirm: passwordConfirmValue,
      })
      setTimeout(() => navigate('/questionnaire'), 100)
    } catch (err: any) {
      if (err?.email) setError(err.email[0])
      else if (err?.username) setError(err.username[0])
      else if (err?.password) setError(err.password[0])
      else if (err?.non_field_errors) setError(err.non_field_errors[0])
      else setError('Registration failed')
    } finally {
      setLoading(false)
    }
  }

  // Attach listeners using event delegation on the container
  useEffect(() => {
    if (!htmlContent || !containerRef.current) return

    const container = containerRef.current

    const handleFormSubmit = (e: Event) => {
      const form = e.target as HTMLFormElement
      if (form.tagName !== 'FORM') return
      e.preventDefault()
      
      const emailInput = form.querySelector('#email') as HTMLInputElement | null
      const passwordInput = form.querySelector('#password') as HTMLInputElement | null
      const confirmInput = form.querySelector('#confirm-password') as HTMLInputElement | null
      
      const emailValue = emailInput?.value?.trim() || ''
      const passwordValue = passwordInput?.value || ''
      const passwordConfirmValue = confirmInput?.value || ''
      
      handleRegister(emailValue, passwordValue, passwordConfirmValue)
    }

    const handleButtonClick = (e: Event) => {
      const target = e.target as HTMLElement
      if (target.tagName === 'BUTTON' && target.getAttribute('type') === 'submit') {
        e.preventDefault()
        const form = target.closest('form') as HTMLFormElement | null
        if (!form) return
        
        const emailInput = form.querySelector('#email') as HTMLInputElement | null
        const passwordInput = form.querySelector('#password') as HTMLInputElement | null
        const confirmInput = form.querySelector('#confirm-password') as HTMLInputElement | null
        
        const emailValue = emailInput?.value?.trim() || ''
        const passwordValue = passwordInput?.value || ''
        const passwordConfirmValue = confirmInput?.value || ''
        
        handleRegister(emailValue, passwordValue, passwordConfirmValue)
      }
    }

    container.addEventListener('submit', handleFormSubmit)
    container.addEventListener('click', handleButtonClick)

    return () => {
      container.removeEventListener('submit', handleFormSubmit)
      container.removeEventListener('click', handleButtonClick)
    }
  }, [htmlContent])

  return (
    <div>
      {error && (
        <div style={{
          position: 'fixed',
          top: '20px',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 9999,
          color: '#d32f2f',
          padding: '10px 20px',
          backgroundColor: '#ffebee',
          borderRadius: '4px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
        }}>
          {error}
        </div>
      )}
      <div ref={containerRef} dangerouslySetInnerHTML={{ __html: htmlContent }} />
    </div>
  )
}
