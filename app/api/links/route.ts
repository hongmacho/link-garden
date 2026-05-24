export const dynamic = 'force-dynamic'

import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { links, tags, linkTags } from '@/lib/db/schema'
import { eq, inArray } from 'drizzle-orm'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const status = searchParams.get('status')
    const tagId = searchParams.get('tagId')

    let allLinks = await db.select().from(links).all()

    if (status) {
      allLinks = allLinks.filter((l) => l.status === status)
    }

    if (tagId) {
      const taggedLinkIds = await db
        .select({ linkId: linkTags.linkId })
        .from(linkTags)
        .where(eq(linkTags.tagId, parseInt(tagId)))
        .all()
      const ids = taggedLinkIds.map((r) => r.linkId)
      allLinks = allLinks.filter((l) => ids.includes(l.id))
    }

    const linksWithTags = await Promise.all(
      allLinks.map(async (link) => {
        const linkTagRows = await db
          .select({ tag: tags })
          .from(linkTags)
          .innerJoin(tags, eq(linkTags.tagId, tags.id))
          .where(eq(linkTags.linkId, link.id))
          .all()
        return { ...link, tags: linkTagRows.map((r) => r.tag) }
      })
    )

    return NextResponse.json({ success: true, data: linksWithTags })
  } catch (error) {
    console.error('Error fetching links:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch links' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { url, title, description, notes, tagIds = [] } = body

    if (!url || typeof url !== 'string' || url.trim() === '') {
      return NextResponse.json(
        { success: false, error: 'URL is required' },
        { status: 400 }
      )
    }
    if (!title || typeof title !== 'string' || title.trim() === '') {
      return NextResponse.json(
        { success: false, error: 'Title is required' },
        { status: 400 }
      )
    }

    const newLink = await db
      .insert(links)
      .values({ url: url.trim(), title: title.trim(), description, notes })
      .returning()

    if (tagIds.length > 0) {
      await db.insert(linkTags).values(
        tagIds.map((tagId: number) => ({ linkId: newLink[0].id, tagId }))
      )
    }

    const linkTagRows = await db
      .select({ tag: tags })
      .from(linkTags)
      .innerJoin(tags, eq(linkTags.tagId, tags.id))
      .where(eq(linkTags.linkId, newLink[0].id))
      .all()

    return NextResponse.json({
      success: true,
      data: { ...newLink[0], tags: linkTagRows.map((r) => r.tag) },
    })
  } catch (error) {
    console.error('Error creating link:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create link' },
      { status: 500 }
    )
  }
}
