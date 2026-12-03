/**
 * Sales-recommendation rule bank tests (node pool) — pure matching logic
 * plus a buildAskPrompt integration check.
 */
import { describe, expect, test } from 'vitest'
import { matchRecommendations, RECOMMENDATION_RULES } from './recommendations'
import { buildAskPrompt } from './rag'

describe('matchRecommendations', () => {
  test('matches MOQ + customizer intents from a buyer question', () => {
    const rules = matchRecommendations('What is your MOQ for custom sup boards?')
    expect(rules.map((r) => r.intent)).toEqual(['moq-pricing', 'customizer'])
  })

  test('matches certification intent, not the "ce" inside "ocean"', () => {
    expect(matchRecommendations('CE certification for Europe').map((r) => r.intent)).toContain('certifications')
    expect(matchRecommendations('Ocean paddle boards on a calm lake')).toHaveLength(0)
  })

  test('matches vertical intents (resort, club, school, private label)', () => {
    expect(matchRecommendations('Do you do private label for resorts?').map((r) => r.intent)).toEqual([
      'private-label',
      'resorts',
    ])
    expect(matchRecommendations('Boards for our paddle club').map((r) => r.intent)).toEqual(['clubs'])
    expect(matchRecommendations('SUP school training fleet').map((r) => r.intent)).toEqual(['schools'])
  })

  test('matches CJK triggers', () => {
    expect(matchRecommendations('定制桨板').map((r) => r.intent)).toContain('customizer')
    expect(matchRecommendations('起订量是多少').map((r) => r.intent)).toContain('moq-pricing')
  })

  test('respects the limit and rule order on ties', () => {
    const all = matchRecommendations('resort hotel', 10)
    expect(all.map((r) => r.intent)).toEqual(['resorts'])
    const limited = matchRecommendations('What is your MOQ for custom sup boards?', 1)
    expect(limited.map((r) => r.intent)).toEqual(['moq-pricing'])
  })

  test('returns [] when nothing matches', () => {
    expect(matchRecommendations('quark traversal photon tachyon')).toEqual([])
  })

  test('every rule link points at a real site route shape', () => {
    for (const rule of RECOMMENDATION_RULES) {
      expect(rule.triggers.length).toBeGreaterThan(0)
      expect(rule.links.length).toBeGreaterThan(0)
      for (const link of rule.links) {
        expect(link.url.startsWith('/')).toBe(true)
        expect(link.label.length).toBeGreaterThan(0)
      }
    }
  })
})

describe('buildAskPrompt — recommendations integration', () => {
  const chunks = [{ text: 'Board specs', url: '/products/x', title: 'X' }]

  test('injects matched recommendations and their links into the system prompt', () => {
    const recommendations = matchRecommendations('Do you do private label for resorts?')
    const { system } = buildAskPrompt({ question: 'Do you do private label for resorts?', chunks, recommendations })
    expect(system).toContain('Sales recommendations')
    expect(system).toContain('/private-label-sup')
    expect(system).toContain('/solutions/resort-sup')
  })

  test('omits the section when no recommendations match', () => {
    const { system } = buildAskPrompt({ question: 'quark traversal photon tachyon', chunks })
    expect(system).not.toContain('Sales recommendations')
  })
})
