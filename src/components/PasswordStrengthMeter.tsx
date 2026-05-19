import { useState } from 'react'
import {
  calculatePasswordStrength,
  type PasswordStrength,
} from '../utils/passwordStrength'

const strengthProgress: Record<PasswordStrength, number> = {
  vacía: 0,
  débil: 25,
  media: 50,
  fuerte: 75,
  'muy fuerte': 100,
}

export function PasswordStrengthMeter() {
  const [password, setPassword] = useState('')

  const strength = calculatePasswordStrength(password)
  const progress = strengthProgress[strength]

  return (
    <main style={{ maxWidth: '520px', margin: '40px auto', fontFamily: 'Arial' }}>
      <h1
        style={{
          fontSize: '42px',
          lineHeight: '1.15',
          marginBottom: '28px',
          textAlign: 'center',
        }}
      >
        Medidor de fortaleza de contraseña
      </h1>

      <div style={{ marginBottom: '16px' }}>
        <label htmlFor="password">Contraseña</label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          style={{
            display: 'block',
            width: '100%',
            padding: '10px',
            marginTop: '10px',
            boxSizing: 'border-box',
          }}
        />
      </div>

      <p>
        Fortaleza actual: <strong>{strength}</strong>
      </p>

      <div
        role="progressbar"
        aria-label="Progreso de fortaleza"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={progress}
        style={{
          width: '100%',
          height: '18px',
          border: '1px solid #333',
          borderRadius: '10px',
          overflow: 'hidden',
          marginTop: '8px',
        }}
      >
        <div
          style={{
            width: `${progress}%`,
            height: '100%',
            transition: 'width 0.2s ease',
            backgroundColor: '#4caf50',
          }}
        />
      </div>

      <p>{progress}%</p>
    </main>
  )
}