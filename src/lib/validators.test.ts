import { describe, expect, it } from 'vitest'
import { isEmail, isEmpty, minLength, normalizeText, sanitizeText } from './validators'

describe('validators', () => {
  it('isEmail accepts valid emails and rejects invalid ones', () => {
    expect(isEmail('raj@example.com')).toBe(true)
    expect(isEmail('a@b.co')).toBe(true)
    expect(isEmail('not-an-email')).toBe(false)
    expect(isEmail('')).toBe(false)
    expect(isEmail('a@b')).toBe(false)
  })

  it('isEmpty trims', () => {
    expect(isEmpty('   ')).toBe(true)
    expect(isEmpty('')).toBe(true)
    expect(isEmpty(' x ')).toBe(false)
  })

  it('minLength works on trimmed length', () => {
    expect(minLength('hello', 5)).toBe(true)
    expect(minLength('  hi  ', 3)).toBe(false)
  })

  it('normalizeText collapses whitespace', () => {
    expect(normalizeText('  a   b  ')).toBe('a b')
  })

  it('sanitizeText strips angle brackets', () => {
    expect(sanitizeText('<script>alert(1)</script>')).toBe('scriptalert(1)/script')
  })
})
