import { describe, expect, it } from 'vitest'
import { askRaj, FALLBACK_ANSWER } from './fuse'

describe('askRaj', () => {
  it('answers a question about FlexiFunnels from the data', () => {
    const answer = askRaj('What did you test at FlexiFunnels?')
    expect(answer).toContain('26')
  })

  it('answers a tools question', () => {
    const answer = askRaj('Which QA tools do you use?')
    expect(answer.length).toBeGreaterThan(20)
  })

  it('answers an education question', () => {
    const answer = askRaj('What is your education?')
    expect(answer.toLowerCase()).toContain('parul')
  })

  it('returns the fallback for gibberish', () => {
    expect(askRaj('zxcvbnm qwerty asdfg')).toBe(FALLBACK_ANSWER)
  })

  it('returns empty string for empty input', () => {
    expect(askRaj('   ')).toBe('')
  })
})
