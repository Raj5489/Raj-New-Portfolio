import Fuse from 'fuse.js'
import { faqEntries } from '../data/faq'

/**
 * Local fuzzy matcher for the "Ask Raj" assistant. No backend, no API keys.
 */

const fuse = new Fuse(faqEntries, {
  keys: ['question', 'keywords'],
  threshold: 0.4,
  ignoreLocation: true,
})

export const SUGGESTED_QUESTIONS: string[] = [
  'What did you test at FlexiFunnels?',
  'Which QA tools do you use?',
  'Show your projects',
  'Where are you based?',
  'How can I hire you?',
]

export const FALLBACK_ANSWER =
  'I can only answer from my own data so far. Ask me about my experience, skills, projects, education, or how to reach me — or use the contact form and I’ll reply personally.'

/** Returns an answer string for a free-text question. */
export function askRaj(query: string): string {
  const q = query.trim()
  if (!q) return ''

  const results = fuse.search(q)
  if (results.length > 0 && results[0].score !== undefined && results[0].score < 0.45) {
    return results[0].item.answer
  }

  // Last-resort direct keyword hit.
  const lowered = q.toLowerCase()
  const hit = faqEntries.find((e) =>
    e.keywords.some((k) => k.includes(lowered) || lowered.includes(k)),
  )
  return hit ? hit.answer : FALLBACK_ANSWER
}
