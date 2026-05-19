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
    <section>
      <h1>Medidor de fortaleza de contraseña</h1>

      <div>
        <label htmlFor="password">Contraseña</label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />
      </div>

      <p>Fortaleza actual:</p>
      <p>{strength}</p>

      <div
        role="progressbar"
        aria-label="Progreso de fortaleza"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={progress}
      >
        <div>{progress}%</div>
      </div>
    </section>
  )
}