import { useState, useEffect, useMemo } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import authService from '../services/auth'

type QuestionType = 'single' | 'multi' | 'text'

type Option = {
  value: string
  label: string
}

type Question = {
  id: string
  title: string
  type: QuestionType
  options?: Option[]
  placeholder?: string
  section?: string
}

type AnswerMap = Record<string, string | string[]>

export default function Questionnaire() {
  const navigate = useNavigate()
  const location = useLocation()
  const { user } = useAuth()
  
  // Extract product from search params (?product=ready, ?product=go-long, etc)
  const searchParams = new URLSearchParams(location.search)
  const productFromUrl = searchParams.get('product') || ''

  const questions: Question[] = useMemo(() => ([
      {
        id: 'treatment_priority',
        title: 'What matters most to you in a treatment?',
        type: 'single',
        options: [
          { value: 'control', label: 'Gaining more control' },
          { value: 'anxiety', label: 'Less performance anxiety' },
          { value: 'discreet', label: 'Quick, easy & discreet' },
          { value: 'doctors', label: 'Backed by real doctors' },
          { value: 'all', label: 'All of the above' },
        ],
      },
      {
        id: 'for_whom',
        title: 'Is this treatment for you or someone else?',
        type: 'single',
        options: [
          { value: 'myself', label: 'Myself' },
          { value: 'someone_else', label: 'Someone else' },
        ],
      },
      {
        id: 'relationship_status',
        title: 'What is your relationship status?',
        type: 'single',
        options: [
          { value: 'single', label: 'Single' },
          { value: 'relationship', label: 'In a relationship' },
          { value: 'married', label: 'Married' },
          { value: 'complicated', label: "It's complicated" },
        ],
      },
      {
        id: 'height',
        title: 'What is your height?',
        type: 'text',
        placeholder: "e.g. 6' 0\"",
      },
      {
        id: 'weight',
        title: 'What is your current weight?',
        type: 'text',
        placeholder: 'e.g. 180 lbs',
      },
      {
        id: 'ready_timing',
        title: 'When it comes to sex, when do you want to be ready?',
        type: 'single',
        options: [
          { value: 'anytime', label: 'Whenever the time is right' },
          { value: 'planned', label: 'I prefer to plan ahead' },
        ],
      },
      {
        id: 'energy_levels',
        title: 'How are your energy levels?',
        type: 'single',
        options: [
          { value: 'satisfied', label: "I'm satisfied with my energy levels" },
          { value: 'could_improve', label: "I'm satisfied, but my energy could improve" },
          { value: 'not_satisfied', label: "I'm not satisfied with my energy levels" },
        ],
      },
      {
        id: 'physical_performance',
        title: 'How is your physical performance (in the gym or during sports)?',
        type: 'single',
        options: [
          { value: 'satisfied', label: "I'm satisfied with my performance" },
          { value: 'could_improve', label: "I'm satisfied, but I can improve" },
          { value: 'not_satisfied', label: "I'm not satisfied with my performance" },
        ],
      },
      {
        id: 'nutrition',
        title: 'Do you focus on getting the right nutrition?',
        type: 'single',
        options: [
          { value: 'balanced', label: 'Yes, I eat a balanced diet' },
          { value: 'needs_support', label: 'No, I could use some support' },
        ],
      },
      {
        id: 'performance_improvements',
        title: 'What sexual performance improvements are you looking for?',
        type: 'multi',
        options: [
          { value: 'easier_erections', label: 'Make it easier to get erections' },
          { value: 'stronger_erections', label: 'Get stronger erections' },
          { value: 'maintain_erections', label: 'Make it easier to maintain erections' },
          { value: 'control_ejaculation', label: 'Have more control over ejaculation' },
          { value: 'last_longer', label: 'Last longer before ejaculation' },
        ],
      },
      {
        id: 'symptoms',
        title: 'Do you have any of the following symptoms?',
        type: 'multi',
        options: [
          { value: 'low_energy', label: 'Low energy' },
          { value: 'low_motivation', label: 'Low motivation' },
          { value: 'decreased_endurance', label: 'Decreased physical endurance' },
          { value: 'decreased_strength', label: 'Decreased physical strength' },
          { value: 'none', label: 'None of these' },
        ],
      },
      {
        id: 'activity_capacity',
        title: 'Are you able to climb up 2 flights of stairs, walk 4 blocks on flat terrain or engage in sexual activity without needing to stop because of physical symptoms?',
        type: 'single',
        options: [
          { value: 'yes', label: 'Yes' },
          { value: 'no', label: 'No' },
        ],
      },
      {
        id: 'conditions',
        title: 'Have you ever been diagnosed with or prescribed medication for any of the following conditions?',
        type: 'multi',
        options: [
          { value: 'blood_pressure', label: 'Abnormal blood pressure (high or low)' },
          { value: 'diabetes', label: 'Diabetes' },
          { value: 'kidney', label: 'Kidney problems' },
          { value: 'liver', label: 'Liver problems' },
          { value: 'none', label: 'None of these' },
        ],
      },
      {
        id: 'family_history',
        title: 'Has a close family member ever been diagnosed with bipolar disorder, attempted suicide, or been hospitalized for major depression?',
        type: 'single',
        options: [
          { value: 'yes', label: 'Yes' },
          { value: 'no', label: 'No' },
        ],
      },
      {
        id: 'heart_conditions',
        title: 'Do you have or have you previously been diagnosed with any of the following heart conditions?',
        type: 'multi',
        options: [
          { value: 'pacemaker', label: 'Pacemaker or Implantable Cardioverter Defibrillator (ICD)' },
          { value: 'heart_attack', label: 'Heart attack' },
          { value: 'congestive_heart_failure', label: 'Congestive heart failure' },
          { value: 'angina', label: 'Chest pain (angina)' },
          { value: 'heart_surgery', label: 'Heart surgery (bypass, stents, valves)' },
          { value: 'arrhythmia', label: 'Irregular heartbeat (arrhythmia/atrial fibrillation)' },
          { value: 'none', label: 'None of these' },
        ],
      },
      {
        id: 'medications',
        title: 'Are you currently taking any of the following medications?',
        type: 'multi',
        options: [
          { value: 'nitrates', label: 'Nitrates (e.g., nitroglycerin, isosorbide)' },
          { value: 'alpha_blockers', label: 'Alpha-blockers (e.g., Flomax/tamsulosin, Cardura/doxazosin)' },
          { value: 'gc_stimulators', label: 'Guanylate cyclase stimulators (e.g., Adempas/riociguat)' },
          { value: 'none', label: 'None of these' },
        ],
      },
      {
        id: 'poppers',
        title: 'Do you use any of the following?',
        type: 'multi',
        options: [
          { value: 'poppers', label: '"Poppers" (Amyl Nitrate or Butyl Nitrate)' },
          { value: 'none', label: 'None of these' },
        ],
      },
      {
        id: 'vision_loss',
        title: 'Have you ever experienced a sudden decrease or loss of vision in one or both eyes?',
        type: 'single',
        options: [
          { value: 'yes', label: 'Yes' },
          { value: 'no', label: 'No' },
        ],
      },
      {
        id: 'hearing_loss',
        title: 'Have you ever experienced a sudden decrease or loss of hearing?',
        type: 'single',
        options: [
          { value: 'yes', label: 'Yes' },
          { value: 'no', label: 'No' },
        ],
      },
      {
        id: 'allergies',
        title: 'Do you have any allergies to the following?',
        type: 'multi',
        options: [
          { value: 'tadalafil', label: 'Tadalafil (Cialis®)' },
          { value: 'sildenafil', label: 'Sildenafil (Viagra®)' },
          { value: 'vardenafil', label: 'Vardenafil (Levitra®)' },
          { value: 'avanafil', label: 'Avanafil (Stendra®)' },
          { value: 'none', label: 'None of these' },
        ],
      },
      {
        id: 'other_meds',
        title: 'Are you currently taking any other medications, supplements, or vitamins?',
        type: 'single',
        options: [
          { value: 'yes', label: 'Yes' },
          { value: 'no', label: 'No' },
        ],
      },
      {
        id: 'hair_loss_meds',
        title: 'Are you currently taking any medications for hair loss?',
        type: 'single',
        options: [
          { value: 'yes', label: 'Yes' },
          { value: 'no', label: 'No' },
        ],
      },
      {
        id: 'other_conditions',
        title: "Do you have any other medical conditions or take any other medications that haven't been mentioned?",
        type: 'single',
        options: [
          { value: 'yes', label: 'Yes' },
          { value: 'no', label: 'No' },
        ],
      },
      {
        id: 'plan',
        title: 'Which personalized plan would you like to choose?',
        type: 'single',
        options: [
          { value: 'daily_tadalafil_hair', label: 'Daily Tadalafil + Hair (Compounded with Finasteride and Minoxidil)' },
          { value: 'daily_tadalafil', label: 'Daily Tadalafil (Standard ED only)' },
          { value: 'sildenafil', label: 'Sildenafil (Use as needed)' },
        ],
      },
    ]), [])

    const [step, setStep] = useState(0)
    const [direction, setDirection] = useState<'next' | 'prev'>('next')
    const [answers, setAnswers] = useState<AnswerMap>({})
    const [loading, setLoading] = useState(false)
    const [prefilling, setPrefilling] = useState(true)
    const [error, setError] = useState('')
    const [hasExisting, setHasExisting] = useState(false)
  const [showRegForm, setShowRegForm] = useState(false)
  const [regEmail, setRegEmail] = useState('')
  const [regPassword, setRegPassword] = useState('')
  const [regPassword2, setRegPassword2] = useState('')
  const [regError, setRegError] = useState('')
  const [regLoading, setRegLoading] = useState(false)
  const [product, setProduct] = useState<string>('')

  useEffect(() => {
    setProduct(productFromUrl)

    if (user) {
      // User is logged in, try to fetch existing questionnaire
      const fetchExisting = async () => {
        try {
          const response = await authService.fetchWithAuth('http://localhost:8000/api/auth/questionnaire/')

          if (response.ok) {
            const data = await response.json()
            setHasExisting(true)
            setAnswers({
              ...data.answers,
              treatment_priority: data.treatment_priority || data.answers?.treatment_priority || '',
            })
          }
        } catch (err) {
          // ignore fetch errors for prefill
        } finally {
          setPrefilling(false)
        }
      }

      fetchExisting()
    } else {
      // User is not logged in, allow them to proceed with questionnaire
      // They will be prompted to register at the end
      setPrefilling(false)
    }
  }, [user, productFromUrl])

  const currentQuestion = questions[step]
  const totalSteps = questions.length

    const setSingleAnswer = (id: string, value: string) => {
      setAnswers((prev) => ({ ...prev, [id]: value }))
    }

    const toggleMultiAnswer = (id: string, value: string) => {
      setAnswers((prev) => {
        const existing = Array.isArray(prev[id]) ? (prev[id] as string[]) : []

        // If "none" is selected, it clears others; selecting any other clears "none".
        if (value === 'none') {
          return { ...prev, [id]: ['none'] }
        }
        const withoutNone = existing.filter((v) => v !== 'none')
        const alreadySelected = withoutNone.includes(value)
        const next = alreadySelected ? withoutNone.filter((v) => v !== value) : [...withoutNone, value]
        return { ...prev, [id]: next }
      })
    }

    const setTextAnswer = (id: string, value: string) => {
      setAnswers((prev) => ({ ...prev, [id]: value }))
    }

    const isStepValid = (question: Question) => {
      const value = answers[question.id]
      if (question.type === 'single' || question.type === 'text') {
        return typeof value === 'string' && value.trim().length > 0
      }
      if (question.type === 'multi') {
        return Array.isArray(value) && value.length > 0
      }
      return false
    }

    const goNext = () => {
      if (!isStepValid(currentQuestion)) {
        setError('Please answer before continuing')
        return
      }
      setError('')
      setDirection('next')
      setStep((s) => Math.min(s + 1, totalSteps - 1))
    }

    const goPrev = () => {
      setError('')
      setDirection('prev')
      setStep((s) => Math.max(s - 1, 0))
    }

    const handleSubmit = async () => {
      if (!isStepValid(currentQuestion)) {
        setError('Please answer before continuing')
        return
      }

    if (user) {
      // If already logged in, save and redirect
      setLoading(true)
      setError('')

      const payload = {
        treatment_priority: typeof answers.treatment_priority === 'string' ? answers.treatment_priority : '',
        answers,
      }

      try {
        const response = await authService.fetchWithAuth('http://localhost:8000/api/auth/questionnaire/', {
          method: hasExisting ? 'PUT' : 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(payload),
        })

        if (!response.ok) {
          throw new Error('Failed to save questionnaire')
        }

        // Redirect to leadconnector booking
        window.location.href = 'https://api.leadconnectorhq.com/widget/bookings/john-castro-personal-calendar-lhdadctpb'
      } catch (err: any) {
        setError(err.message || 'Failed to save questionnaire')
      } finally {
        setLoading(false)
      }
    } else {
      // Show registration form
      setShowRegForm(true)
    }
  }

  const handleRegister = async () => {
    setRegError('')
    if (!regEmail || !regPassword || !regPassword2) {
      setRegError('All fields required')
      return
    }
    if (regPassword !== regPassword2) {
      setRegError('Passwords do not match')
      return
    }
    if (regPassword.length < 8) {
      setRegError('Password must be at least 8 characters')
      return
    }

    setRegLoading(true)

    try {
      const registerResp = await fetch('http://localhost:8000/api/auth/register/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: regEmail,
          username: regEmail.split('@')[0],
          password: regPassword,
          password_confirm: regPassword2,
        }),
      })

      if (!registerResp.ok) {
        const errorData = await registerResp.json()
        throw new Error(Object.values(errorData).flat().join(', '))
      }

      const regData = await registerResp.json()
      localStorage.setItem('access_token', regData.access)
      localStorage.setItem('refresh_token', regData.refresh)
      localStorage.setItem('user', JSON.stringify(regData.user))

      // Save questionnaire with answers
      const payload = {
        treatment_priority: typeof answers.treatment_priority === 'string' ? answers.treatment_priority : '',
        answers,
      }

      const questResp = await authService.fetchWithAuth('http://localhost:8000/api/auth/questionnaire/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      })

      if (!questResp.ok) {
        throw new Error('Failed to save questionnaire')
      }

      // Redirect to leadconnector booking
      window.location.href = 'https://api.leadconnectorhq.com/widget/bookings/john-castro-personal-calendar-lhdadctpb'
    } catch (err: any) {
      setRegError(err.message || 'Registration failed')
    } finally {
      setRegLoading(false)
    }
  }

  if (prefilling) {
    return (
      <div className="questionnaire-page">
        <div className="questionnaire-card">
          <div className="questionnaire-brand">RUGIET</div>
          <h1 className="questionnaire-title">Loading questionnaire...</h1>
        </div>
      </div>
    )
  }

  const renderOptions = (question: Question) => {
      if (question.type === 'single') {
        const selected = answers[question.id] as string | undefined
        return (
          <div className="questionnaire-options">
            {question.options?.map((option) => (
              <label
                key={option.value}
                className={`questionnaire-option ${selected === option.value ? 'selected' : ''}`}
                onClick={() => setSingleAnswer(question.id, option.value)}
              >
                <span className="option-mark" aria-hidden>
                  {selected === option.value ? '●' : '○'}
                </span>
                <span>{option.label}</span>
                <input
                  type="radio"
                  name={question.id}
                  value={option.value}
                  checked={selected === option.value}
                  onChange={() => setSingleAnswer(question.id, option.value)}
                />
              </label>
            ))}
          </div>
        )
      }

      if (question.type === 'multi') {
        const selected = Array.isArray(answers[question.id]) ? (answers[question.id] as string[]) : []
        return (
          <div className="questionnaire-options">
            {question.options?.map((option) => {
              const isSelected = selected.includes(option.value)
              return (
                <label
                  key={option.value}
                  className={`questionnaire-option ${isSelected ? 'selected' : ''}`}
                  onClick={() => toggleMultiAnswer(question.id, option.value)}
                >
                  <span className="option-mark" aria-hidden>
                    {isSelected ? '●' : '○'}
                  </span>
                  <span>{option.label}</span>
                  <input
                    type="checkbox"
                    name={question.id}
                    value={option.value}
                    checked={isSelected}
                    onChange={() => toggleMultiAnswer(question.id, option.value)}
                  />
                </label>
              )
            })}
          </div>
        )
      }

      return (
        <div className="questionnaire-input">
          <input
            type="text"
            value={typeof answers[question.id] === 'string' ? (answers[question.id] as string) : ''}
            placeholder={question.placeholder}
            onChange={(e) => setTextAnswer(question.id, e.target.value)}
          />
        </div>
      )
    }

    return (
      <div className="questionnaire-page">
        <div className="questionnaire-card">
          <div className="questionnaire-brand">RUGIET</div>

          {showRegForm ? (
            <div className="questionnaire-slide">
              <h1 className="questionnaire-title">Register to Schedule</h1>
              <p style={{ marginBottom: '20px', color: '#6f645a', fontSize: '14px' }}>
                We just need you to register before you can schedule a consultation.
              </p>

              <form style={{ display: 'flex', flexDirection: 'column', gap: '16px' }} onSubmit={(e) => { e.preventDefault(); handleRegister(); }}>
                <input
                  type="email"
                  placeholder="Email"
                  value={regEmail}
                  onChange={(e) => setRegEmail(e.target.value)}
                  style={{
                    padding: '12px 16px',
                    border: '1px solid #cdbfb0',
                    borderRadius: '10px',
                    fontSize: '16px',
                  }}
                />
                <input
                  type="password"
                  placeholder="Password (min 8 characters)"
                  value={regPassword}
                  onChange={(e) => setRegPassword(e.target.value)}
                  style={{
                    padding: '12px 16px',
                    border: '1px solid #cdbfb0',
                    borderRadius: '10px',
                    fontSize: '16px',
                  }}
                />
                <input
                  type="password"
                  placeholder="Confirm Password"
                  value={regPassword2}
                  onChange={(e) => setRegPassword2(e.target.value)}
                  style={{
                    padding: '12px 16px',
                    border: '1px solid #cdbfb0',
                    borderRadius: '10px',
                    fontSize: '16px',
                  }}
                />
                {regError && <p className="questionnaire-error">{regError}</p>}
                <button
                  type="submit"
                  disabled={regLoading}
                  className="questionnaire-submit"
                  style={{ marginTop: '8px' }}
                >
                  {regLoading ? 'Creating Account...' : 'Create Account & Continue'}
                </button>
              </form>
            </div>
          ) : (
            <>
              <div className="questionnaire-progress">Step {step + 1} of {totalSteps}</div>

              <div className="questionnaire-stage" key={currentQuestion.id}>
                <div className={`questionnaire-slide ${direction === 'next' ? 'slide-in-next' : 'slide-in-prev'}`}>
                  <h1 className="questionnaire-title">{currentQuestion.title}</h1>
                  {renderOptions(currentQuestion)}
                  {error && <p className="questionnaire-error">{error}</p>}
                </div>
              </div>

              <div className="questionnaire-nav">
                <button
                  type="button"
                  className="questionnaire-nav-btn ghost"
                  onClick={goPrev}
                  disabled={step === 0 || loading}
                >
                  ← Back
                </button>

                {step < totalSteps - 1 ? (
                  <button
                    type="button"
                    className="questionnaire-nav-btn"
                    onClick={goNext}
                    disabled={loading}
                  >
                    Next →
                  </button>
                ) : (
                  <button
                    type="button"
                    className="questionnaire-submit"
                    onClick={handleSubmit}
                    disabled={loading}
                  >
                    {loading ? 'Saving...' : 'Submit'}
                  </button>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    )
  }
