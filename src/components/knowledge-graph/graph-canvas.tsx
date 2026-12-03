import * as React from 'react'
import { Minus, Plus, RotateCcw } from 'lucide-react'
import { useLocalizePath } from '@/features/i18n/use-localize-path'
import {
  KNOWLEDGE_NODE_TYPES,
  type KnowledgeNode,
  type KnowledgeNodeType,
  type KnowledgeRelation,
  type KnowledgeRelationType,
} from '@/product/knowledge-graph'

/**
 * Interactive knowledge-graph canvas (ported from the afarer reference
 * implementation). A small force simulation lays the nodes out; the visitor
 * can pan, zoom, drag nodes and click one to open its details in the side
 * panel. All chrome (legend, panel, controls) is React-rendered and localized
 * by the caller through `labels`; only the graph itself is drawn on canvas.
 */

export const GRAPH_COLORS: Record<KnowledgeNodeType, { bg: string; border: string }> = {
  service: { bg: '#0284c7', border: '#0369a1' },
  product: { bg: '#059669', border: '#047857' },
  technology: { bg: '#7c3aed', border: '#6d28d9' },
  material: { bg: '#d97706', border: '#b45309' },
  audience: { bg: '#dc2626', border: '#b91c1c' },
  quality: { bg: '#0891b2', border: '#0e7490' },
  facility: { bg: '#4f46e5', border: '#4338ca' },
}

export interface GraphLabels {
  clickHint: string
  legend: string
  relations: string
  connected: string
  viewPage: string
  zoomIn: string
  zoomOut: string
  resetView: string
  typeLabels: Record<KnowledgeNodeType, string>
  relationLabels: Record<KnowledgeRelationType, string>
}

interface SimNode {
  id: string
  type: KnowledgeNodeType
  name: string
  x: number
  y: number
  vx: number
  vy: number
  radius: number
  pinned: boolean
}

interface SimEdge {
  source: SimNode
  target: SimNode
  type: KnowledgeRelationType
}

const LABEL_FONT = '11px Inter, system-ui, sans-serif'

/** Reads a CSS color token so canvas text follows the active theme. */
function cssColor(name: string, fallback: string): string {
  if (typeof window === 'undefined') return fallback
  const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim()
  return v || fallback
}

export function GraphCanvas({
  nodes,
  relations,
  labels,
}: {
  nodes: KnowledgeNode[]
  relations: KnowledgeRelation[]
  labels: GraphLabels
}) {
  const canvasRef = React.useRef<HTMLCanvasElement>(null)
  const wrapRef = React.useRef<HTMLDivElement>(null)
  const controlsRef = React.useRef<{ zoomIn(): void; zoomOut(): void; reset(): void } | null>(null)
  const [selectedId, setSelectedId] = React.useState<string | null>(null)
  const selectedRef = React.useRef<string | null>(null)
  const fl = useLocalizePath()

  const select = React.useCallback((id: string | null) => {
    selectedRef.current = id
    setSelectedId(id)
  }, [])

  React.useEffect(() => {
    const canvas = canvasRef.current
    const wrap = wrapRef.current
    if (!canvas || !wrap) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const degree = new Map<string, number>()
    for (const r of relations) {
      degree.set(r.source, (degree.get(r.source) ?? 0) + 1)
      degree.set(r.target, (degree.get(r.target) ?? 0) + 1)
    }

    const simNodes: SimNode[] = nodes.map((n, i) => {
      // Deterministic seed positions: a golden-angle spread around the centre
      // keeps the layout stable between renders instead of reshuffling on
      // every mount (Math.random made the graph jump on locale switches).
      const angle = i * 2.399963
      const dist = 80 + (i % 7) * 55
      return {
        id: n.id,
        type: n.type,
        name: n.name,
        x: Math.cos(angle) * dist,
        y: Math.sin(angle) * dist,
        vx: 0,
        vy: 0,
        radius: 10 + (degree.get(n.id) ?? 0) * 1.6,
        pinned: false,
      }
    })
    const simMap = new Map<string, SimNode>(simNodes.map((n) => [n.id, n]))
    const edges: SimEdge[] = relations
      .map((r) => {
        const source = simMap.get(r.source)
        const target = simMap.get(r.target)
        if (!source || !target) return null
        return { source, target, type: r.type }
      })
      .filter((e): e is SimEdge => e !== null)

    let scale = 1
    let offsetX = 0
    let offsetY = 0
    let hovered: SimNode | null = null
    let dragging: SimNode | null = null
    let dragOffX = 0
    let dragOffY = 0
    let panning = false
    let panX = 0
    let panY = 0
    let animId: number | null = null
    let disposed = false

    const resize = () => {
      const rect = wrap.getBoundingClientRect()
      const dpr = window.devicePixelRatio || 1
      canvas.width = rect.width * dpr
      canvas.height = rect.height * dpr
      canvas.style.width = `${rect.width}px`
      canvas.style.height = `${rect.height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      draw()
    }

    const width = () => canvas.width / (window.devicePixelRatio || 1)
    const height = () => canvas.height / (window.devicePixelRatio || 1)

    const canvasPos = (e: { clientX: number; clientY: number }) => {
      const rect = canvas.getBoundingClientRect()
      return { x: e.clientX - rect.left, y: e.clientY - rect.top }
    }

    const screenToWorld = (sx: number, sy: number) => ({
      x: (sx - offsetX - width() / 2) / scale,
      y: (sy - offsetY - height() / 2) / scale,
    })

    const nodeAt = (sx: number, sy: number): SimNode | null => {
      const w = screenToWorld(sx, sy)
      for (let i = simNodes.length - 1; i >= 0; i--) {
        const n = simNodes[i]
        const dx = n.x - w.x
        const dy = n.y - w.y
        if (dx * dx + dy * dy < (n.radius + 4) * (n.radius + 4)) return n
      }
      return null
    }

    const simulate = () => {
      if (disposed) return
      const repulsion = 5000
      const attraction = 0.005
      const damping = 0.85
      const centerForce = 0.002

      for (let i = 0; i < simNodes.length; i++) {
        if (simNodes[i].pinned) continue
        for (let j = i + 1; j < simNodes.length; j++) {
          const dx = simNodes[i].x - simNodes[j].x
          const dy = simNodes[i].y - simNodes[j].y
          const dist = Math.sqrt(dx * dx + dy * dy) || 1
          const force = repulsion / (dist * dist)
          const fx = (dx / dist) * force
          const fy = (dy / dist) * force
          simNodes[i].vx += fx
          simNodes[i].vy += fy
          simNodes[j].vx -= fx
          simNodes[j].vy -= fy
        }
      }

      for (const e of edges) {
        const dx = e.target.x - e.source.x
        const dy = e.target.y - e.source.y
        const dist = Math.sqrt(dx * dx + dy * dy) || 1
        const force = (dist - 200) * attraction
        const fx = (dx / dist) * force
        const fy = (dy / dist) * force
        if (!e.source.pinned) {
          e.source.vx += fx
          e.source.vy += fy
        }
        if (!e.target.pinned) {
          e.target.vx -= fx
          e.target.vy -= fy
        }
      }

      let energy = 0
      for (const n of simNodes) {
        if (n.pinned) continue
        n.vx += -n.x * centerForce
        n.vy += -n.y * centerForce
        n.vx *= damping
        n.vy *= damping
        n.x += n.vx
        n.y += n.vy
        energy += Math.abs(n.vx) + Math.abs(n.vy)
      }
      draw()
      if (energy > 0.1) animId = requestAnimationFrame(simulate)
      else animId = null
    }

    const startSim = () => {
      if (animId !== null) cancelAnimationFrame(animId)
      for (const n of simNodes) n.pinned = false
      animId = requestAnimationFrame(simulate)
    }

    const draw = () => {
      const w = width()
      const h = height()
      ctx.clearRect(0, 0, w, h)
      ctx.save()
      ctx.translate(offsetX + w / 2, offsetY + h / 2)
      ctx.scale(scale, scale)

      const selId = selectedRef.current
      const selected = selId ? simMap.get(selId) : null

      for (const e of edges) {
        const lit = selected && (e.source === selected || e.target === selected)
        ctx.beginPath()
        ctx.moveTo(e.source.x, e.source.y)
        ctx.lineTo(e.target.x, e.target.y)
        ctx.strokeStyle = lit ? 'rgba(34, 211, 238, 0.6)' : 'rgba(148, 163, 184, 0.25)'
        ctx.lineWidth = lit ? 2 : 1
        ctx.stroke()
      }

      const labelColor = cssColor('--foreground', '#eaf3f8')
      for (const n of simNodes) {
        const color = GRAPH_COLORS[n.type]
        const isSelected = selected === n
        const isHovered = hovered === n
        const isConnected =
          selected !== null &&
          edges.some(
            (e) =>
              (e.source === selected && e.target === n) ||
              (e.target === selected && e.source === n),
          )

        ctx.beginPath()
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2)
        ctx.fillStyle = color.bg
        ctx.globalAlpha = selected ? (isSelected || isConnected ? 1 : 0.3) : isHovered ? 1 : 0.85
        ctx.fill()
        ctx.globalAlpha = 1

        if (isHovered || isSelected) {
          ctx.beginPath()
          ctx.arc(n.x, n.y, n.radius + 2, 0, Math.PI * 2)
          ctx.strokeStyle = '#facc15'
          ctx.lineWidth = 2
          ctx.stroke()
        }

        ctx.fillStyle = labelColor
        ctx.font = LABEL_FONT
        ctx.textAlign = 'center'
        ctx.globalAlpha = selected ? (isSelected || isConnected ? 1 : 0.25) : 0.8
        ctx.fillText(n.name, n.x, n.y + n.radius + 14)
        ctx.globalAlpha = 1
      }
      ctx.restore()
    }

    const onMouseDown = (e: MouseEvent) => {
      const pos = canvasPos(e)
      const node = nodeAt(pos.x, pos.y)
      if (node) {
        dragging = node
        node.pinned = true
        const w = screenToWorld(pos.x, pos.y)
        dragOffX = node.x - w.x
        dragOffY = node.y - w.y
      } else {
        panning = true
        panX = pos.x
        panY = pos.y
      }
    }

    const onMouseMove = (e: MouseEvent) => {
      const pos = canvasPos(e)
      if (dragging) {
        const w = screenToWorld(pos.x, pos.y)
        dragging.x = w.x + dragOffX
        dragging.y = w.y + dragOffY
        draw()
        return
      }
      if (panning) {
        offsetX += pos.x - panX
        offsetY += pos.y - panY
        panX = pos.x
        panY = pos.y
        draw()
        return
      }
      const node = nodeAt(pos.x, pos.y)
      canvas.style.cursor = node ? 'pointer' : 'grab'
      if (node !== hovered) {
        hovered = node
        draw()
      }
    }

    const onMouseUp = (e: MouseEvent) => {
      const pos = canvasPos(e)
      if (dragging && dragging === nodeAt(pos.x, pos.y)) {
        select(dragging.id)
      }
      if (dragging && dragging !== nodeAt(pos.x, pos.y)) {
        // dropped elsewhere — leave it pinned where the visitor placed it
        startSim()
      }
      dragging = null
      panning = false
      draw()
    }

    const onMouseLeave = () => {
      dragging = null
      panning = false
      hovered = null
      draw()
    }

    const onWheel = (e: WheelEvent) => {
      e.preventDefault()
      const delta = e.deltaY > 0 ? 0.9 : 1.1
      const pos = canvasPos(e)
      // anchor the zoom on the cursor: keep the world point under the
      // cursor at the same screen position (screen = world·scale + offset).
      const w = screenToWorld(pos.x, pos.y)
      scale = Math.max(0.2, Math.min(5, scale * delta))
      offsetX = pos.x - w.x * scale - width() / 2
      offsetY = pos.y - w.y * scale - height() / 2
      draw()
    }

    let touchDist = 0
    let touchPan = false
    let touchX = 0
    let touchY = 0

    const onTouchStart = (e: TouchEvent) => {
      e.preventDefault()
      if (e.touches.length === 1) {
        const t = e.touches[0]
        touchX = t.clientX
        touchY = t.clientY
        touchPan = true
        const pos = canvasPos(t)
        const node = nodeAt(pos.x, pos.y)
        if (node) {
          select(node.id)
          touchPan = false
        }
      } else if (e.touches.length === 2) {
        const dx = e.touches[0].clientX - e.touches[1].clientX
        const dy = e.touches[0].clientY - e.touches[1].clientY
        touchDist = Math.sqrt(dx * dx + dy * dy)
      }
    }

    const onTouchMove = (e: TouchEvent) => {
      e.preventDefault()
      if (e.touches.length === 1 && touchPan) {
        const t = e.touches[0]
        offsetX += t.clientX - touchX
        offsetY += t.clientY - touchY
        touchX = t.clientX
        touchY = t.clientY
        draw()
      } else if (e.touches.length === 2) {
        const dx = e.touches[0].clientX - e.touches[1].clientX
        const dy = e.touches[0].clientY - e.touches[1].clientY
        const dist = Math.sqrt(dx * dx + dy * dy)
        if (touchDist > 0) {
          const delta = dist / touchDist
          scale = Math.max(0.2, Math.min(5, scale * delta))
          draw()
        }
        touchDist = dist
      }
    }

    const onTouchEnd = (e: TouchEvent) => {
      e.preventDefault()
      touchPan = false
      touchDist = 0
    }

    canvas.addEventListener('mousedown', onMouseDown)
    canvas.addEventListener('mousemove', onMouseMove)
    canvas.addEventListener('mouseup', onMouseUp)
    canvas.addEventListener('mouseleave', onMouseLeave)
    canvas.addEventListener('wheel', onWheel, { passive: false })
    canvas.addEventListener('touchstart', onTouchStart, { passive: false })
    canvas.addEventListener('touchmove', onTouchMove, { passive: false })
    canvas.addEventListener('touchend', onTouchEnd, { passive: false })
    window.addEventListener('resize', resize)

    controlsRef.current = {
      zoomIn: () => {
        scale = Math.min(5, scale * 1.3)
        draw()
      },
      zoomOut: () => {
        scale = Math.max(0.2, scale / 1.3)
        draw()
      },
      reset: () => {
        scale = 1
        offsetX = 0
        offsetY = 0
        select(null)
        startSim()
        draw()
      },
    }

    resize()
    startSim()

    return () => {
      disposed = true
      if (animId !== null) cancelAnimationFrame(animId)
      canvas.removeEventListener('mousedown', onMouseDown)
      canvas.removeEventListener('mousemove', onMouseMove)
      canvas.removeEventListener('mouseup', onMouseUp)
      canvas.removeEventListener('mouseleave', onMouseLeave)
      canvas.removeEventListener('wheel', onWheel)
      canvas.removeEventListener('touchstart', onTouchStart)
      canvas.removeEventListener('touchmove', onTouchMove)
      canvas.removeEventListener('touchend', onTouchEnd)
      window.removeEventListener('resize', resize)
      controlsRef.current = null
    }
  }, [nodes, relations, select])

  const selected = nodes.find((n) => n.id === selectedId) ?? null
  const touched = relations.filter((r) => r.source === selectedId || r.target === selectedId)
  const connectedIds = new Set<string>()
  for (const r of touched) {
    connectedIds.add(r.source)
    connectedIds.add(r.target)
  }
  connectedIds.delete(selectedId ?? '')
  const connected = nodes.filter((n) => connectedIds.has(n.id))

  return (
    <div className="flex flex-col gap-4 lg:flex-row">
      {/* canvas + controls */}
      <div ref={wrapRef} className="relative min-h-[420px] flex-1 overflow-hidden rounded-2xl border border-border-2 bg-bg-alt md:min-h-[560px]">
        <canvas ref={canvasRef} className="block h-full w-full cursor-grab" aria-label={selected ? selected.name : labels.legend} />
        <div className="absolute right-3 top-3 z-10 flex flex-col gap-1">
          <button
            type="button"
            aria-label={labels.zoomIn}
            title={labels.zoomIn}
            onClick={() => controlsRef.current?.zoomIn()}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-border bg-background text-fg-2 transition-colors hover:bg-bg-alt"
          >
            <Plus size={16} />
          </button>
          <button
            type="button"
            aria-label={labels.zoomOut}
            title={labels.zoomOut}
            onClick={() => controlsRef.current?.zoomOut()}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-border bg-background text-fg-2 transition-colors hover:bg-bg-alt"
          >
            <Minus size={16} />
          </button>
          <button
            type="button"
            aria-label={labels.resetView}
            title={labels.resetView}
            onClick={() => controlsRef.current?.reset()}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-border bg-background text-fg-2 transition-colors hover:bg-bg-alt"
          >
            <RotateCcw size={15} />
          </button>
        </div>
      </div>

      {/* sidebar: legend + detail */}
      <aside className="w-full shrink-0 lg:w-[300px]">
        <div className="rounded-2xl border border-border bg-bg-alt p-5">
          <h3 className="mb-3 text-[0.85rem] font-semibold uppercase tracking-[0.04em] text-fg-3">{labels.legend}</h3>
          <div className="flex flex-col gap-1.5">
            {KNOWLEDGE_NODE_TYPES.map((type) => (
              <span key={type} className="flex items-center gap-2 text-[0.82rem] text-fg-2">
                <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: GRAPH_COLORS[type].bg }} aria-hidden="true" />
                {labels.typeLabels[type]}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-3 rounded-2xl border border-border bg-bg-alt p-5">
          {selected ? (
            <div>
              <p className="text-[0.72rem] font-semibold uppercase tracking-[0.05em] text-fg-3">
                {labels.typeLabels[selected.type]}
              </p>
              <h4 className="mt-0.5 font-display text-[1.05rem] font-bold">{selected.name}</h4>
              <p className="mt-2 text-[0.83rem] leading-relaxed text-fg-2">{selected.description}</p>

              {touched.length > 0 && (
                <div className="mt-4">
                  <h5 className="text-[0.78rem] font-semibold uppercase tracking-[0.04em] text-fg-3">
                    {labels.relations.replace('{count}', String(touched.length))}
                  </h5>
                  <ul className="mt-1.5 flex flex-col gap-1">
                    {touched.map((r) => {
                      const otherId = r.source === selectedId ? r.target : r.source
                      const other = nodes.find((n) => n.id === otherId)
                      if (!other) return null
                      return (
                        <li key={`${r.source}-${r.target}-${r.type}`} className="border-b border-border-2 pb-1 text-[0.8rem] text-fg-2 last:border-0">
                          {r.source === selectedId ? selected.name : other.name}{' '}
                          <span className="font-medium text-primary">{labels.relationLabels[r.type]}</span>{' '}
                          {r.source === selectedId ? other.name : selected.name}
                        </li>
                      )
                    })}
                  </ul>
                </div>
              )}

              {connected.length > 0 && (
                <div className="mt-4">
                  <h5 className="text-[0.78rem] font-semibold uppercase tracking-[0.04em] text-fg-3">
                    {labels.connected.replace('{count}', String(connected.length))}
                  </h5>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {connected.map((n) => (
                      <button
                        key={n.id}
                        type="button"
                        onClick={() => select(n.id)}
                        className="cursor-pointer rounded-full border px-2.5 py-0.5 text-[0.75rem] font-medium transition-transform hover:-translate-y-px"
                        style={{
                          borderColor: GRAPH_COLORS[n.type].bg,
                          color: GRAPH_COLORS[n.type].bg,
                        }}
                      >
                        {n.name}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {selected.href && (
                <a
                  href={fl(selected.href)}
                  className="mt-4 inline-flex items-center gap-1.5 text-[0.85rem] font-semibold text-primary hover:underline"
                >
                  {labels.viewPage} →
                </a>
              )}
              <button
                type="button"
                onClick={() => select(null)}
                className="mt-3 w-full cursor-pointer rounded-lg border border-border bg-background px-3 py-1.5 text-[0.8rem] text-fg-2 transition-colors hover:bg-bg-alt"
              >
                ✕
              </button>
            </div>
          ) : (
            <p className="pt-6 text-center text-[0.88rem] text-fg-3">{labels.clickHint}</p>
          )}
        </div>
      </aside>
    </div>
  )
}
