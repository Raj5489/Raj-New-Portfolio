import { describe, expect, it } from 'vitest'
import {
  achievements,
  certifications,
  contactTopics,
  education,
  experience,
  identity,
  projects,
  skillGroups,
  stats,
} from './portfolio'

describe('portfolio data integrity', () => {
  it('identity is complete', () => {
    expect(identity.name).toBe('Raj Vankar')
    expect(identity.fullName).toBe('Raj Dhirubhai Vankar')
    expect(identity.email).toContain('@')
    expect(identity.github).toMatch(/^https:\/\//)
    expect(identity.linkedin).toMatch(/^https:\/\//)
    expect(identity.languages.length).toBeGreaterThan(0)
  })

  it('experience has the three roles in order', () => {
    expect(experience).toHaveLength(3)
    expect(experience[0].company).toBe('FlexiFunnels')
    expect(experience[1].company).toBe('Jashma Info Soft Pvt Ltd')
    expect(experience[2].company).toBe('Maximux Completion System')
    for (const job of experience) {
      expect(job.highlights.length).toBeGreaterThan(0)
    }
  })

  it('projects are unique and well-formed', () => {
    expect(projects).toHaveLength(3)
    const slugs = projects.map((p) => p.slug)
    expect(new Set(slugs).size).toBe(slugs.length)
    for (const p of projects) {
      expect(p.title.length).toBeGreaterThan(0)
      expect(p.tech.length).toBeGreaterThan(0)
      expect(p.bullets.length).toBeGreaterThanOrEqual(2)
      expect(p.qaAngle.length).toBeGreaterThan(0)
    }
  })

  it('skill groups are non-empty', () => {
    expect(skillGroups.length).toBeGreaterThan(0)
    for (const g of skillGroups) {
      expect(g.items.length).toBeGreaterThan(0)
    }
  })

  it('education & certifications & achievements exist', () => {
    expect(education.length).toBeGreaterThanOrEqual(2)
    expect(certifications.length).toBeGreaterThan(0)
    expect(achievements.length).toBeGreaterThan(0)
  })

  it('stats are positive and labelled', () => {
    expect(stats.length).toBeGreaterThanOrEqual(5)
    for (const s of stats) {
      expect(s.value).toBeGreaterThan(0)
      expect(s.label.length).toBeGreaterThan(0)
    }
  })

  it('contact topics include the standard ones', () => {
    expect(contactTopics).toContain('Job opportunity')
    expect(contactTopics).toContain('Freelance QA')
    expect(contactTopics).toContain('Question')
    expect(contactTopics).toContain('Other')
  })
})
