export const dynamic = 'force-dynamic'

import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { links, tags, linkTags } from '@/lib/db/schema'
import { eq } from 'drizzle-orm'

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: idStr } = await params
    const id = parseInt(idStr)
    if (isNaN(id)) {
      return NextResponse.json(
        { success: false, error: 'Invalid link ID' },
        { status: 400 }
      )
    }

    const body = await request.json()
    const { status, notes, tagIds } = body

    const updateData: Record<string, unknown> = {}
    if (status) updateData.status = status
    if (notes !== undefined) updateData.notes = notes

    if (Object.keys(updateData).length > 0) {
      await db.update(links).set(updateData).where(eq(links.id, id))
    }

    if (tagIds !== undefined) {
      await db.delete(linkTags).where(eq(linkTags.linkId, id))
      if (tagIds.length > 0) {
        await db.insert(linkTags).values(
          tagIds.map((tagId: number) => ({ linkId: id, tagId }))
        )
      }
    }

    const updated = await db.select().from(links).where(eq(links.id, id)).all()
    if (updated.length === 0) {
      return NextResponse.json(
        { success: false, error: 'Link not found' },
        { status: 404 }
      )
    }

    const linkTagRows = await db
      .select({ tag: tags })
      .from(linkTags)
      .innerJoin(tags, eq(linkTags.tagId, tags.id))
      .where(eq(linkTags.linkId, id))
      .all()

    return NextResponse.json({
      success: true,
      data: { ...updated[0], tags: linkTagRows.map((r) => r.tag) },
    })
  } catch (error) {
    console.error('Error updating link:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to update link' },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: idStr } = await params
    const id = parseInt(idStr)
    if (isNaN(id)) {
      return NextResponse.json(
        { success: false, error: 'Invalid link ID' },
        { status: 400 }
      )
    }

    const deleted = await db
      .delete(links)
      .where(eq(links.id, id))
      .returning()

    if (deleted.length === 0) {
      return NextResponse.json(
        { success: false, error: 'Link not found' },
        { status: 404 }
      )
    }

    return NextResponse.json({ success: true, data: deleted[0] })
  } catch (error) {
    console.error('Error deleting link:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to delete link' },
      { status: 500 }
    )
  }
}
