import { useState } from 'react'

interface CounterProps {
  initial?: number
  step?: number
}

const Counter = ({ initial = 0, step = 1 }: CounterProps) => {
  const [count, setCount] = useState(initial)

  const increment = () => setCount((value) => value + step)
  const decrement = () => setCount((value) => value - step)
  const reset = () => setCount(initial)

  return (
    <div className="counter-card">
      <div className="counter-display" aria-live="polite">
        <span className="label">Count</span>
        <strong className="value">{count}</strong>
      </div>
      <div className="counter-actions">
        <button type="button" onClick={decrement} aria-label="Decrease">
          –
        </button>
        <button type="button" onClick={reset} aria-label="Reset">
          Reset
        </button>
        <button type="button" onClick={increment} aria-label="Increase">
          +
        </button>
      </div>
      <p className="hint">Adjust the count to verify state updates.</p>
    </div>
  )
}

export default Counter
