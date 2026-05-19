import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { PasswordStrengthMeter } from './PasswordStrengthMeter'

describe('PasswordStrengthMeter', () => {
  it('renders a password input', () => {
    render(<PasswordStrengthMeter />)

    const input = screen.getByLabelText(/contraseña/i)

    expect(input).toBeInTheDocument()
    expect(input).toHaveAttribute('type', 'password')
  })

  it('renders the initial strength as "vacía"', () => {
    render(<PasswordStrengthMeter />)

    expect(screen.getByText('vacía')).toBeInTheDocument()
  })

  it('shows "débil" when the user writes a short password', async () => {
    const user = userEvent.setup()
    render(<PasswordStrengthMeter />)

    await user.type(screen.getByLabelText(/contraseña/i), 'abc123')

    expect(screen.getByText('débil')).toBeInTheDocument()
  })

  it('shows "media" when the password has 8 or more characters without numbers or symbols', async () => {
    const user = userEvent.setup()
    render(<PasswordStrengthMeter />)

    await user.type(screen.getByLabelText(/contraseña/i), 'abcdefgh')

    expect(screen.getByText('media')).toBeInTheDocument()
  })

  it('shows "fuerte" when the password has 8 or more characters and at least one number', async () => {
    const user = userEvent.setup()
    render(<PasswordStrengthMeter />)

    await user.type(screen.getByLabelText(/contraseña/i), 'abcdefg1')

    expect(screen.getByText('fuerte')).toBeInTheDocument()
  })

  it('shows "muy fuerte" when the password has a number and a symbol', async () => {
    const user = userEvent.setup()
    render(<PasswordStrengthMeter />)

    await user.type(screen.getByLabelText(/contraseña/i), 'abcdef1!')

    expect(screen.getByText('muy fuerte')).toBeInTheDocument()
  })

  it('returns to "vacía" when the password is deleted', async () => {
    const user = userEvent.setup()
    render(<PasswordStrengthMeter />)

    const input = screen.getByLabelText(/contraseña/i)

    await user.type(input, 'abcdef1!')
    await user.clear(input)

    expect(screen.getByText('vacía')).toBeInTheDocument()
  })

  it('renders an accessible input using label query', () => {
    render(<PasswordStrengthMeter />)

    expect(screen.getByLabelText(/contraseña/i)).toBeInTheDocument()
  })

  it('renders a progress bar for the password strength', () => {
    render(<PasswordStrengthMeter />)

    expect(screen.getByRole('progressbar')).toBeInTheDocument()
  })

  it('updates the progress bar when the password becomes very strong', async () => {
    const user = userEvent.setup()
    render(<PasswordStrengthMeter />)

    await user.type(screen.getByLabelText(/contraseña/i), 'abcdef1!')

    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '100')
  })
})