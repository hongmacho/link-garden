'use client'

import { useState, useEffect, useCallback } from 'react'

interface Tag {
  id: number
  name: string
}

interface Link {
  id: number
  url: string
  title: string
  description: string | null
  status: 'unread' | 'reading' | 'read'
  notes: string | null
  createdAt: number
  tags: Tag[]
}

const STATUS_LABELS: Record<string, string> = {
  unread: '읽지 않음',
  reading: '읽는 중',
  read: '읽음',
}

const STATUS_COLORS: Record<string, string> = {
  unread: 'bg-gray-100 text-gray-700',
  reading: 'bg-blue-100 text-blue-700',
  read: 'bg-green-100 text-green-700',
}

export default function Home() {
  const [links, setLinks] = useState<Link[]>([])
  const [tags, setTags] = useState<Tag[]>([])
  const [filterStatus, setFilterStatus] = useState('')
  const [filterTagId, setFilterTagId] = useState('')
  const [showAddForm, setShowAddForm] = useState(false)
  const [newUrl, setNewUrl] = useState('')
  const [newTitle, setNewTitle] = useState('')
  const [newDesc, setNewDesc] = useState('')
  const [newTagIds, setNewTagIds] = useState<number[]>([])
  const [newTagName, setNewTagName] = useState('')

  const fetchLinks = useCallback(async () => {
    const params = new URLSearchParams()
    if (filterStatus) params.set('status', filterStatus)
    if (filterTagId) params.set('tagId', filterTagId)
    const res = await fetch(`/api/links?${params}`)
    const json = await res.json()
    if (json.success) setLinks(json.data)
  }, [filterStatus, filterTagId])

  const fetchTags = useCallback(async () => {
    const res = await fetch('/api/tags')
    const json = await res.json()
    if (json.success) setTags(json.data)
  }, [])

  useEffect(() => {
    fetchLinks()
    fetchTags()
  }, [fetchLinks, fetchTags])

  const addLink = async () => {
    if (!newUrl.trim() || !newTitle.trim()) return
    await fetch('/api/links', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        url: newUrl,
        title: newTitle,
        description: newDesc || undefined,
        tagIds: newTagIds,
      }),
    })
    setNewUrl('')
    setNewTitle('')
    setNewDesc('')
    setNewTagIds([])
    setShowAddForm(false)
    fetchLinks()
  }

  const updateStatus = async (id: number, status: string) => {
    await fetch(`/api/links/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    })
    fetchLinks()
  }

  const deleteLink = async (id: number) => {
    await fetch(`/api/links/${id}`, { method: 'DELETE' })
    fetchLinks()
  }

  const addTag = async () => {
    if (!newTagName.trim()) return
    const res = await fetch('/api/tags', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: newTagName }),
    })
    const json = await res.json()
    if (json.success) {
      setNewTagName('')
      fetchTags()
    }
  }

  const unreadCount = links.filter((l) => l.status === 'unread').length
  const readingCount = links.filter((l) => l.status === 'reading').length
  const readCount = links.filter((l) => l.status === 'read').length

  return (
    <main className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Link Garden</h1>
            <p className="text-gray-500 mt-1">북마크 + 태그 + 읽기 큐 관리</p>
          </div>
          <button
            onClick={() => setShowAddForm((v) => !v)}
            className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium"
          >
            + 링크 추가
          </button>
        </div>

        <div className="grid grid-cols-3 gap-4">
          {[
            { label: '읽지 않음', count: unreadCount, color: 'bg-gray-100' },
            { label: '읽는 중', count: readingCount, color: 'bg-blue-50' },
            { label: '읽음', count: readCount, color: 'bg-green-50' },
          ].map(({ label, count, color }) => (
            <div key={label} className={`${color} rounded-xl p-4 text-center`}>
              <div className="text-2xl font-bold">{count}</div>
              <div className="text-sm text-gray-600">{label}</div>
            </div>
          ))}
        </div>

        {showAddForm && (
          <div className="bg-white rounded-xl shadow p-5 space-y-3">
            <h2 className="font-semibold text-gray-800">새 링크 추가</h2>
            <input
              className="w-full border rounded-lg px-3 py-2 text-sm"
              placeholder="URL"
              value={newUrl}
              onChange={(e) => setNewUrl(e.target.value)}
            />
            <input
              className="w-full border rounded-lg px-3 py-2 text-sm"
              placeholder="제목"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
            />
            <input
              className="w-full border rounded-lg px-3 py-2 text-sm"
              placeholder="설명 (선택)"
              value={newDesc}
              onChange={(e) => setNewDesc(e.target.value)}
            />
            {tags.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <button
                    key={tag.id}
                    onClick={() =>
                      setNewTagIds((prev) =>
                        prev.includes(tag.id)
                          ? prev.filter((id) => id !== tag.id)
                          : [...prev, tag.id]
                      )
                    }
                    className={`px-3 py-1 rounded-full text-xs border ${
                      newTagIds.includes(tag.id)
                        ? 'bg-green-600 text-white border-green-600'
                        : 'bg-white text-gray-600 border-gray-300'
                    }`}
                  >
                    #{tag.name}
                  </button>
                ))}
              </div>
            )}
            <div className="flex gap-2">
              <button
                onClick={addLink}
                className="px-4 py-2 bg-green-600 text-white rounded-lg text-sm hover:bg-green-700"
              >
                저장
              </button>
              <button
                onClick={() => setShowAddForm(false)}
                className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm"
              >
                취소
              </button>
            </div>
          </div>
        )}

        <div className="flex gap-4">
          <div className="w-48 shrink-0 space-y-3">
            <div className="bg-white rounded-xl shadow p-4">
              <h3 className="font-semibold text-sm text-gray-700 mb-2">
                상태 필터
              </h3>
              <select
                className="w-full border rounded px-2 py-1 text-sm"
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
              >
                <option value="">전체</option>
                <option value="unread">읽지 않음</option>
                <option value="reading">읽는 중</option>
                <option value="read">읽음</option>
              </select>
            </div>

            <div className="bg-white rounded-xl shadow p-4">
              <h3 className="font-semibold text-sm text-gray-700 mb-2">
                태그
              </h3>
              <div className="space-y-1">
                <button
                  onClick={() => setFilterTagId('')}
                  className={`w-full text-left px-2 py-1 rounded text-sm ${
                    !filterTagId
                      ? 'bg-green-100 text-green-700 font-medium'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  전체
                </button>
                {tags.map((tag) => (
                  <button
                    key={tag.id}
                    onClick={() =>
                      setFilterTagId((prev) =>
                        prev === String(tag.id) ? '' : String(tag.id)
                      )
                    }
                    className={`w-full text-left px-2 py-1 rounded text-sm ${
                      filterTagId === String(tag.id)
                        ? 'bg-green-100 text-green-700 font-medium'
                        : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    #{tag.name}
                  </button>
                ))}
              </div>
              <div className="flex gap-1 mt-3">
                <input
                  className="flex-1 border rounded px-2 py-1 text-xs"
                  placeholder="새 태그"
                  value={newTagName}
                  onChange={(e) => setNewTagName(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && addTag()}
                />
                <button
                  onClick={addTag}
                  className="px-2 py-1 bg-green-600 text-white rounded text-xs"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          <div className="flex-1 space-y-3">
            {links.length === 0 ? (
              <div className="bg-white rounded-xl shadow p-8 text-center text-gray-400">
                링크가 없습니다. 새 링크를 추가해보세요.
              </div>
            ) : (
              links.map((link) => (
                <div
                  key={link.id}
                  className="bg-white rounded-xl shadow p-4 space-y-2"
                >
                  <div className="flex items-start justify-between gap-2">
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-blue-600 hover:underline text-sm"
                    >
                      {link.title}
                    </a>
                    <span
                      className={`shrink-0 px-2 py-0.5 rounded-full text-xs ${STATUS_COLORS[link.status]}`}
                    >
                      {STATUS_LABELS[link.status]}
                    </span>
                  </div>

                  {link.description && (
                    <p className="text-xs text-gray-500">{link.description}</p>
                  )}

                  {link.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1">
                      {link.tags.map((tag) => (
                        <span
                          key={tag.id}
                          className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded-full text-xs"
                        >
                          #{tag.name}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="flex gap-2 pt-1">
                    {(['unread', 'reading', 'read'] as const).map((s) => (
                      <button
                        key={s}
                        onClick={() => updateStatus(link.id, s)}
                        disabled={link.status === s}
                        className={`px-2 py-1 rounded text-xs ${
                          link.status === s
                            ? 'bg-gray-200 text-gray-400 cursor-default'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        {STATUS_LABELS[s]}
                      </button>
                    ))}
                    <button
                      onClick={() => deleteLink(link.id)}
                      className="ml-auto px-2 py-1 rounded text-xs text-red-500 hover:bg-red-50"
                    >
                      삭제
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </main>
  )
}
