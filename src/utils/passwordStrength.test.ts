import { describe, expect, it } from 'vitest'
import { calculatePasswordStrength } from './passwordStrength'

describe('calculatePasswordStrength', () => {
  it('returns "vacía" when password is empty', () => {
    expect(calculatePasswordStrength('')).toBe('vacía')
  })

  it('returns "débil" when password has less than 8 characters', () => {
    expect(calculatePasswordStrength('abc123')).toBe('débil')
  })

  it('returns "media" when password has 8 or more characters without numbers or symbols', () => {
    expect(calculatePasswordStrength('abcdefgh')).toBe('media')
  })

  it('returns "fuerte" when password has 8 or more characters and at least one number', () => {
    expect(calculatePasswordStrength('abcdefg1')).toBe('fuerte')
  })

  it('returns "muy fuerte" when password has 8 or more characters, a number and a symbol', () => {
    expect(calculatePasswordStrength('abcdef1!')).toBe('muy fuerte')
  })

  it('does not consider exactly 8 characters without numbers as "débil"', () => {
    expect(calculatePasswordStrength('abcdefgh')).not.toBe('débil')
  })

  it('does not consider exactly 7 characters as "media"', () => {
    expect(calculatePasswordStrength('abcdefg')).not.toBe('media')
  })

  it('returns "débil" when password has only symbols but less than 8 characters', () => {
    expect(calculatePasswordStrength('!!!')).toBe('débil')
  })
})