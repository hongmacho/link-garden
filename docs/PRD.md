# Link Garden - Product Requirements Document

## Overview

**Service Name:** Link Garden (링크 가든)  
**Slug:** link-garden  
**Domain:** Information Management  
**Version:** 1.0.0  
**Release Date:** 2026-05-24

## Problem Statement

Knowledge workers struggle to organize and manage the growing volume of articles, documentation, and online resources they encounter. Without a systematic approach to categorization and tracking, valuable information becomes scattered across bookmarks, browser history, and external tools.

## Solution

Link Garden is a lightweight URL bookmark manager that enables users to:
- Save and organize URLs with titles and descriptions
- Tag resources for easy categorization
- Track reading progress (unread → reading → read)
- Add personal notes and context
- Filter and search by status and tags

## Target Audience

Knowledge workers who:
- Read extensively (articles, documentation, research)
- Need to maintain a personal knowledge base
- Want systematic information management
- Prefer simplicity over complexity

## Core Features

### 1. Link Management
- Save URLs with titles and optional descriptions
- Automatic metadata extraction from URLs
- Edit link details (title, description, notes)
- Delete links with confirmation
- View creation timestamps

### 2. Reading Status Queue
Three-state status tracking:
- **Unread:** New links awaiting review
- **Reading:** Currently being consumed
- **Read:** Completed reading with personal notes
- Quick status transition (drag/drop or buttons)

### 3. Tagging System
- Create and manage custom tags
- Assign multiple tags per link
- Filter links by single or multiple tags
- Tag suggestions based on existing tags

### 4. Notes & Context
- Add personal notes to links
- Edit notes after saving
- Notes persist with link
- Markdown support (future enhancement)

### 5. Filtering & Discovery
- Tab-based view (All, Unread, Reading, Read)
- Tag-based filtering
- Combined status + tag filtering
- Search by title or domain

## User Flows

### Adding a Link
1. User enters URL
2. System fetches title/description (optional)
3. User assigns tags
4. User optionally adds notes
5. Link saved with "unread" status

### Reviewing Links
1. User views Unread tab
2. Clicks link or marks as "reading"
3. Reads content
4. Returns to app, updates status to "read"
5. Optionally adds notes

### Finding Links
1. User applies status filter (tabs)
2. User selects tags from sidebar
3. Results update in real-time
4. User clicks link to open

## Non-Functional Requirements

- **Performance:** Page load < 1s, link operations < 500ms
- **Storage:** SQLite local database (no cloud sync initially)
- **Browser Support:** Modern browsers (Chrome, Firefox, Safari, Edge)
- **Mobile:** Responsive design, touch-friendly UI
- **Offline:** Works offline with local database

## Technical Stack

- **Frontend:** Next.js 15, TypeScript, Tailwind CSS, shadcn/ui
- **Database:** SQLite with Drizzle ORM
- **API:** REST endpoints (Next.js API routes)
- **Deployment:** Vercel (or self-hosted)

## Database Schema

### tables
- **links:** id, url, title, description, status, notes, createdAt
- **tags:** id, name (unique)
- **link_tags:** linkId, tagId (many-to-many relationship)

## Success Metrics

- Users can save and organize 100+ links without performance degradation
- All CRUD operations complete < 500ms
- Tag filtering works smoothly with 50+ unique tags
- Mobile responsive on all screen sizes

## Future Enhancements

- Cloud sync across devices
- Share link collections
- Collaborative collections
- Browser extensions
- Full-text search
- Markdown notes with formatting
- Link categories
- Scheduled digests
- Social features (reactions, comments)

## Constraints

- Phase 1: Single-user, local database only
- No authentication required initially
- No API rate limiting for v1.0
- SQLite file-based (no database server)
