import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

interface QuestionnaireData {
  id: number
  treatment_priority: string
  answers?: Record<string, string | string[]>
  created_at: string
  updated_at: string
}

const TREATMENT_LABELS: Record<string, string> = {
  control: 'Gaining more control',
  anxiety: 'Less performance anxiety',
  discreet: 'Quick, easy & discreet',
  doctors: 'Backed by real doctors',
  all: 'All of the above',
}

export default function Dashboard() {
  const [questionnaire, setQuestionnaire] = useState<QuestionnaireData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const { user } = useAuth()

  useEffect(() => {
    if (!user) {
      navigate('/login')
      return
    }

    const fetchQuestionnaire = async () => {
      try {
        const response = await fetch('http://localhost:8000/api/auth/questionnaire/', {
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('access_token')}`,
          },
        })

        if (response.status === 404) {
          setQuestionnaire(null)
        } else if (response.ok) {
          const data = await response.json()
          setQuestionnaire(data)
        } else {
          setError('Failed to load questionnaire')
        }
      } catch (err: any) {
        setError(err.message || 'Failed to load questionnaire')
      } finally {
        setLoading(false)
      }
    }

    fetchQuestionnaire()
  }, [user, navigate])

  if (loading) {
    return <div className="layout"><p>Loading...</p></div>
  }

  return (
    <div className="layout">
      <div style={{ maxWidth: '600px', margin: '0 auto' }}>
        <br></br>
        <br></br>
        <br></br>

        <h1>Dashboard</h1>

        <div style={{ marginTop: '32px' }}>
          <h2 style={{ fontSize: '20px', marginBottom: '12px' }}>Profile Information</h2>
          <div style={{
            padding: '16px',
            border: '1px solid #ddd',
            borderRadius: '8px',
            backgroundColor: '#f5f5f5',
          }}>
            <p><strong>Email:</strong> {user?.email}</p>
            <p><strong>Username:</strong> {user?.username}</p>
            <p><strong>First Name:</strong> {user?.first_name || 'Not set'}</p>
            <p><strong>Last Name:</strong> {user?.last_name || 'Not set'}</p>
          </div>
        </div>

        <div style={{ marginTop: '32px' }}>
          <h2 style={{ fontSize: '20px', marginBottom: '12px' }}>Questionnaire Response</h2>
          {error && <p style={{ color: '#d41111' }}>{error}</p>}
          {questionnaire ? (
            <div style={{
              padding: '16px',
              border: '1px solid #ddd',
              borderRadius: '8px',
              backgroundColor: '#f5f5f5',
            }}>
              <p><strong>Treatment Priority:</strong> {TREATMENT_LABELS[questionnaire.treatment_priority] || questionnaire.treatment_priority || 'Not set'}</p>
              {questionnaire.answers && (
                <div style={{ marginTop: '12px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  {Object.entries(questionnaire.answers).map(([key, value]) => (
                    <p key={key} style={{ margin: 0 }}>
                      <strong>{key.replace(/_/g, ' ')}:</strong> {Array.isArray(value) ? value.join(', ') : value}
                    </p>
                  ))}
                </div>
              )}
              <p style={{ fontSize: '14px', color: '#666' }}>
                <strong>Last Updated:</strong> {new Date(questionnaire.updated_at).toLocaleDateString()}
              </p>
              <button
                onClick={() => navigate('/questionnaire')}
                style={{
                  marginTop: '12px',
                  padding: '8px 16px',
                  backgroundColor: '#191414',
                  color: '#fffcf9',
                  border: 'none',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  fontSize: '14px',
                  marginRight: '8px',
                }}
              >
                Update Response
              </button>
              <button
                onClick={() => window.location.href = 'https://api.leadconnectorhq.com/widget/bookings/john-castro-personal-calendar-lhdadctpb'}
                style={{
                  marginTop: '12px',
                  padding: '8px 16px',
                  backgroundColor: '#4bbd92',
                  color: '#fffcf9',
                  border: 'none',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  fontSize: '14px',
                }}
              >
                New Appointment
              </button>
            </div>
          ) : (
            <div style={{
              padding: '16px',
              border: '1px solid #ddd',
              borderRadius: '8px',
              backgroundColor: '#f5f5f5',
            }}>
              <p>No questionnaire response found.</p>
              <button
                onClick={() => navigate('/questionnaire')}
                style={{
                  marginTop: '12px',
                  padding: '8px 16px',
                  backgroundColor: '#191414',
                  color: '#fffcf9',
                  border: 'none',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  fontSize: '14px',
                  marginRight: '8px',
                }}
              >
                Complete Questionnaire
              </button>
              <button
                onClick={() => window.location.href = 'https://api.leadconnectorhq.com/widget/bookings/john-castro-personal-calendar-lhdadctpb'}
                style={{
                  marginTop: '12px',
                  padding: '8px 16px',
                  backgroundColor: '#4bbd92',
                  color: '#fffcf9',
                  border: 'none',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  fontSize: '14px',
                }}
              >
                New Appointment
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
