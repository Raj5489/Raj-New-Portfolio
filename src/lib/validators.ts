/**
 * validators.ts — small, dependency-free validation helpers used by the
 * contact form and other inputs. (react-hook-form + zod are added later.)
 */

export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function isEmail(value: string): boolean {
  return EMAIL_PATTERN.test(value.trim())
}

export function isEmpty(value: string): boolean {
  return value.trim().length === 0
}

export function minLength(value: string, min: number): boolean {
  return value.trim().length >= min
}

/** Strip leading/trailing whitespace and collapse repeated spaces. */
export function normalizeText(value: string): string {
  return value.replace(/\s+/g, ' ').trim()
}

/** Basic XSS-ish guard: remove angle brackets from text fields. */
export function sanitizeText(value: string): string {
  return value.replace(/[<>]/g, '')
}
