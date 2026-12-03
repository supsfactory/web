import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { AlertTriangle, CheckCircle2, ExternalLink, FileText, Plus, RefreshCw, Search } from 'lucide-react'
import { useTranslation } from '@/features/i18n/provider'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { AppShell } from '@/components/app/app-shell'
import { useAdminUser } from '@/features/admin/use-admin-user'
import {
  CONTENT_COLLECTIONS,
  getCollection,
  isValidNewFilename,
  type ContentCollection,
} from '@/features/content-admin/collections'
import { validateContentText, newFileTemplate } from '@/features/content-admin/parse'

/**
 * CMS source editor: browse the site's content collections (the YAML/MDX/MD
 * files under src/content/site/), edit them as source with live validation,
 * and commit straight to the repo's main branch via /api/admin-content/* —
 * CI/CD then redeploys. Ported from afarer's Keystatic/admin-worker setup,
 * reshaped for this repo's loader + AppShell admin console.
 */

interface FileEntry {
  name: string
  path: string
  sha: string
  size: number
}

interface EditorFile {
  path: string
  sha: string | null
  format: 'yaml' | 'frontmatter'
}

type Status =
  | { kind: 'none' }
  | { kind: 'ok'; text: string; commitUrl?: string }
  | { kind: 'error'; text: string; conflict?: boolean }

export const Route = createFileRoute('/{-$locale}/admin/content')({
  component: ContentAdminPage,
})

function ContentAdminPage() {
  const { t } = useTranslation()
  const user = useAdminUser()

  const [collectionId, setCollectionId] = useState('pages')
  const collection: ContentCollection = getCollection(collectionId) ?? CONTENT_COLLECTIONS[1]

  const [files, setFiles] = useState<FileEntry[] | null>(null)
  const [filter, setFilter] = useState('')
  const [listError, setListError] = useState<'no-token' | 'error' | null>(null)

  const [current, setCurrent] = useState<EditorFile | null>(null)
  const [text, setText] = useState('')
  const [baseline, setBaseline] = useState('')
  const [commitMsg, setCommitMsg] = useState('')
  const [status, setStatus] = useState<Status>({ kind: 'none' })
  const [busy, setBusy] = useState<'list' | 'file' | 'save' | null>(null)

  const [newName, setNewName] = useState('')
  const dirty = current !== null && text !== baseline

  const statusTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  useEffect(() => () => { if (statusTimer.current) clearTimeout(statusTimer.current) }, [])

  const flash = useCallback((s: Status) => {
    setStatus(s)
    if (statusTimer.current) clearTimeout(statusTimer.current)
    if (s.kind === 'ok' && !s.commitUrl) {
      statusTimer.current = setTimeout(() => setStatus({ kind: 'none' }), 4000)
    }
  }, [])

  /* ── file list ── */
  const loadList = useCallback(async (col: ContentCollection) => {
    setBusy('list')
    setListError(null)
    setFiles(null)
    try {
      const res = await fetch(`/api/admin-content/list?collection=${encodeURIComponent(col.id)}`)
      if (res.status === 503) { setListError('no-token'); return }
      if (!res.ok) { setListError('error'); return }
      const data = (await res.json()) as { files?: FileEntry[] }
      setFiles((data.files ?? []).slice().sort((a, b) => a.name.localeCompare(b.name)))
    } catch {
      setListError('error')
    } finally {
      setBusy(null)
    }
  }, [])

  useEffect(() => { void loadList(collection) }, [collection, loadList])

  const shown = useMemo(() => {
    const f = filter.trim().toLowerCase()
    return (files ?? []).filter((x) => !f || x.name.toLowerCase().includes(f))
  }, [files, filter])

  /* ── editing ── */
  async function openFile(entry: FileEntry) {
    if (dirty && !window.confirm(t('admin.contentDiscard'))) return
    setBusy('file')
    flash({ kind: 'none' })
    try {
      const res = await fetch(`/api/admin-content/read?path=${encodeURIComponent(entry.path)}`)
      if (!res.ok) { flash({ kind: 'error', text: t('admin.contentError') }); return }
      const data = (await res.json()) as { path: string; sha: string; content: string; format: 'yaml' | 'frontmatter' }
      setCurrent({ path: data.path, sha: data.sha, format: data.format })
      setText(data.content)
      setBaseline(data.content)
      setCommitMsg('')
    } catch {
      flash({ kind: 'error', text: t('admin.contentError') })
    } finally {
      setBusy(null)
    }
  }

  function onValidate() {
    if (!current) return
    const result = validateContentText(text, current.format)
    if (result.ok) flash({ kind: 'ok', text: t('admin.contentValid') })
    else flash({ kind: 'error', text: t('admin.contentInvalid', { error: result.error ?? '' }) })
  }

  async function onCommit() {
    if (!current || busy) return
    const result = validateContentText(text, current.format)
    if (!result.ok) {
      flash({ kind: 'error', text: t('admin.contentInvalid', { error: result.error ?? '' }) })
      return
    }
    setBusy('save')
    try {
      const res = await fetch('/api/admin-content/write', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ path: current.path, content: text, sha: current.sha, message: commitMsg }),
      })
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; sha?: string; commitUrl?: string; error?: string }
      if (res.ok && data.ok) {
        setCurrent({ ...current, sha: data.sha ?? current.sha })
        setBaseline(text)
        flash({ kind: 'ok', text: t('admin.contentCommitted'), commitUrl: data.commitUrl })
      } else if (res.status === 409) {
        flash({ kind: 'error', text: t('admin.contentConflict'), conflict: true })
      } else if (data.error === 'no-token') {
        setListError('no-token')
      } else {
        flash({ kind: 'error', text: t('admin.contentError') })
      }
    } catch {
      flash({ kind: 'error', text: t('admin.contentError') })
    } finally {
      setBusy(null)
    }
  }

  async function onCreate() {
    const filename = newName.trim()
    if (!filename || busy) return
    if (!isValidNewFilename(collection, filename)) {
      flash({ kind: 'error', text: t('admin.contentError') })
      return
    }
    setBusy('save')
    try {
      const path = `${collection.dir}/${filename}`
      const template = newFileTemplate(collection.format, filename)
      const res = await fetch('/api/admin-content/write', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ path, content: template, message: `content: add ${filename}` }),
      })
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; sha?: string; commitUrl?: string; error?: string }
      if (res.ok && data.ok) {
        setNewName('')
        setCurrent({ path, sha: data.sha ?? null, format: collection.format })
        setText(template)
        setBaseline(template)
        setCommitMsg('')
        flash({ kind: 'ok', text: t('admin.contentCommitted'), commitUrl: data.commitUrl })
        void loadList(collection)
      } else if (res.status === 409) {
        flash({ kind: 'error', text: t('admin.contentConflict') })
      } else {
        flash({ kind: 'error', text: t('admin.contentError') })
      }
    } catch {
      flash({ kind: 'error', text: t('admin.contentError') })
    } finally {
      setBusy(null)
    }
  }

  // Warn before losing unsaved edits to a navigation/refresh (in-app file
  // switches are guarded by an explicit confirm in openFile).
  useEffect(() => {
    if (!dirty) return
    const handler = (e: BeforeUnloadEvent) => { e.preventDefault() }
    window.addEventListener('beforeunload', handler)
    return () => window.removeEventListener('beforeunload', handler)
  }, [dirty])

  return (
    <AppShell user={user} active="admin-content" crumb={t('admin.navAdmin')}>
      <div className="mb-5">
        <h1 className="page-h">{t('admin.content')}</h1>
        <p className="mt-1.5 text-[14.5px] text-fg-2">{t('admin.contentSub')}</p>
      </div>

      {listError === 'no-token' ? (
        <Card className="flex items-center gap-2.5 p-4 text-sm text-fg-2">
          <AlertTriangle size={17} className="shrink-0 text-amber-500" />
          {t('admin.contentNoToken')}
        </Card>
      ) : (
        <div className="grid items-start gap-4 lg:grid-cols-[280px_1fr]">
          {/* ── sidebar: collection, filter, file list, new file ── */}
          <Card className="flex flex-col gap-3 p-3">
            <div>
              <label className="mb-1.5 block text-[12.5px] font-medium text-fg-2" htmlFor="cms-collection">
                {t('admin.contentCollection')}
              </label>
              <select
                id="cms-collection"
                className="h-9 w-full rounded-[7px] border border-input bg-background px-3 text-sm text-foreground focus-visible:outline-none focus-visible:border-primary focus-visible:ring-[3px] focus-visible:ring-ring"
                value={collection.id}
                onChange={(e) => {
                  setCollectionId(e.target.value)
                  setCurrent(null)
                  setText('')
                  setBaseline('')
                  setStatus({ kind: 'none' })
                }}
              >
                {CONTENT_COLLECTIONS.map((c) => (
                  <option key={c.id} value={c.id}>{c.id}</option>
                ))}
              </select>
            </div>

            <div className="relative">
              <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-fg-3"><Search size={15} /></span>
              <Input
                className="h-9 pl-8 text-sm"
                placeholder={t('admin.contentFilter')}
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
              />
            </div>

            <div className="max-h-[46vh] min-h-[160px] overflow-y-auto">
              {busy === 'list' && <p className="px-1 py-2 text-[13px] text-fg-3">…</p>}
              {listError === 'error' && <p className="px-1 py-2 text-[13px] text-red-500">{t('admin.contentError')}</p>}
              {files !== null && shown.length === 0 && busy !== 'list' && (
                <p className="px-1 py-2 text-[13px] text-fg-3">{t('admin.contentNoFile')}</p>
              )}
              <div className="flex flex-col gap-0.5">
                {shown.map((f) => (
                  <button
                    key={f.path}
                    type="button"
                    onClick={() => void openFile(f)}
                    className={`flex items-center gap-2 rounded-[7px] px-2 py-1.5 text-left text-[13px] transition-colors hover:bg-bg-alt ${
                      current?.path === f.path ? 'bg-bg-alt font-medium text-foreground' : 'text-fg-2'
                    }`}
                  >
                    <FileText size={14} className="shrink-0 text-fg-3" />
                    <span className="truncate">{f.name}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t border-border pt-3">
              <label className="mb-1.5 block text-[12.5px] font-medium text-fg-2" htmlFor="cms-new">
                {t('admin.contentNewFile')}
              </label>
              <div className="flex gap-1.5">
                <Input
                  id="cms-new"
                  className="h-9 text-sm"
                  placeholder={collection.ext === '.yaml' ? `name${collection.ext}` : `name${collection.ext}`}
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  onKeyDown={(e) => { if (e.key === 'Enter') void onCreate() }}
                />
                <Button size="sm" variant="outline" disabled={!newName.trim() || busy !== null} onClick={() => void onCreate()}>
                  <Plus size={15} />
                </Button>
              </div>
            </div>
          </Card>

          {/* ── editor ── */}
          <Card className="flex min-h-[420px] flex-col gap-3 p-4">
            {!current ? (
              <div className="flex flex-1 items-center justify-center py-16 text-sm text-fg-3">
                {t('admin.contentNoFile')}
              </div>
            ) : (
              <>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="truncate font-mono text-[13px] text-fg-2">{current.path}</span>
                  {dirty && (
                    <span className="rounded-full bg-amber-500/15 px-2 py-0.5 text-[11.5px] font-medium text-amber-600 dark:text-amber-400">
                      {t('admin.contentUnsaved')}
                    </span>
                  )}
                  <span className="flex-1" />
                  <Button size="sm" variant="outline" onClick={onValidate} disabled={busy !== null}>
                    <CheckCircle2 size={15} /> {t('admin.contentValidate')}
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    disabled={busy !== null}
                    onClick={() => {
                      const f = (files ?? []).find((x) => x.path === current.path)
                      if (f) void openFile(f)
                    }}
                  >
                    <RefreshCw size={15} /> {t('admin.contentReload')}
                  </Button>
                </div>

                <Textarea
                  className="min-h-[42vh] flex-1 resize-y font-mono text-[13px] leading-relaxed"
                  spellCheck={false}
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  disabled={busy === 'file'}
                />

                <div className="flex flex-wrap items-center gap-2">
                  <Input
                    className="h-9 max-w-[420px] flex-1 text-sm"
                    placeholder={t('admin.contentCommitPlaceholder')}
                    value={commitMsg}
                    onChange={(e) => setCommitMsg(e.target.value)}
                  />
                  <Button size="sm" disabled={busy !== null || !dirty} onClick={() => void onCommit()}>
                    {busy === 'save' ? t('admin.contentCommitting') : t('admin.contentCommit')}
                  </Button>
                </div>

                {status.kind === 'ok' && (
                  <p className="flex items-center gap-2 text-[13px] text-emerald-600 dark:text-emerald-400">
                    <CheckCircle2 size={15} className="shrink-0" />
                    {status.text}
                    {status.commitUrl && (
                      <a
                        href={status.commitUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 underline underline-offset-2"
                      >
                        {t('admin.contentViewCommit')} <ExternalLink size={12} />
                      </a>
                    )}
                  </p>
                )}
                {status.kind === 'error' && (
                  <p className="flex items-start gap-2 text-[13px] text-red-500">
                    <AlertTriangle size={15} className="mt-0.5 shrink-0" />
                    <span className="min-w-0 break-words">{status.text}</span>
                    {status.conflict && (
                      <Button
                        size="sm"
                        variant="outline"
                        className="ml-auto shrink-0"
                        onClick={() => {
                          const f = (files ?? []).find((x) => x.path === current.path)
                          if (f) void openFile(f)
                        }}
                      >
                        <RefreshCw size={14} /> {t('admin.contentReload')}
                      </Button>
                    )}
                  </p>
                )}
              </>
            )}
          </Card>
        </div>
      )}
    </AppShell>
  )
}
