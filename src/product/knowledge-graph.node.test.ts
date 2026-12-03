import { test, expect } from 'vitest'
import {
  KNOWLEDGE_NODES,
  KNOWLEDGE_RELATIONS,
  KNOWLEDGE_NODE_TYPES,
  type KnowledgeRelationType,
} from '@/product/knowledge-graph'
import { PUBLIC_PATHS } from '@/features/seo/seo'

const VALID_RELATIONS: KnowledgeRelationType[] = [
  'produces',
  'built-with',
  'serves',
  'produced-at',
  'certified-by',
  'requires',
]

const nodeIds = new Set(KNOWLEDGE_NODES.map((n) => n.id))
const publicPaths = new Set(PUBLIC_PATHS.map((p) => p.path))

test('knowledge graph: node ids are unique', () => {
  expect(nodeIds.size, 'duplicate node ids').toBe(KNOWLEDGE_NODES.length)
})

test('knowledge graph: node types are valid', () => {
  for (const n of KNOWLEDGE_NODES) {
    expect(KNOWLEDGE_NODE_TYPES.includes(n.type), `${n.id} has invalid type ${n.type}`).toBe(true)
  }
})

test('knowledge graph: every relation references existing nodes with a valid type', () => {
  expect(KNOWLEDGE_RELATIONS.length, 'graph should have relations').toBeGreaterThan(0)
  for (const r of KNOWLEDGE_RELATIONS) {
    expect(nodeIds.has(r.source), `unknown relation source "${r.source}"`).toBe(true)
    expect(nodeIds.has(r.target), `unknown relation target "${r.target}"`).toBe(true)
    expect(r.source !== r.target, `self-relation on "${r.source}"`).toBe(true)
    expect(
      VALID_RELATIONS.includes(r.type),
      `relation ${r.source}->${r.target} has invalid type "${r.type}"`,
    ).toBe(true)
  }
})

test('knowledge graph: relation ids are unique', () => {
  const keys = KNOWLEDGE_RELATIONS.map((r) => `${r.source}|${r.target}|${r.type}`)
  expect(new Set(keys).size, 'duplicate relations').toBe(keys.length)
})

test('knowledge graph: every node participates in at least one relation', () => {
  const connected = new Set<string>()
  for (const r of KNOWLEDGE_RELATIONS) {
    connected.add(r.source)
    connected.add(r.target)
  }
  const orphans = KNOWLEDGE_NODES.filter((n) => !connected.has(n.id)).map((n) => n.id)
  expect(orphans, 'orphan nodes without relations').toEqual([])
})

test('knowledge graph: node hrefs are public (sitemap) paths so the graph doubles as localized internal links', () => {
  for (const n of KNOWLEDGE_NODES) {
    if (!n.href) continue
    expect(publicPaths.has(n.href), `${n.id} href "${n.href}" missing from PUBLIC_PATHS`).toBe(true)
  }
})
