# Link Garden - Roadmap

## Phase 1: MVP (v1.0.0) - Current
**Timeline:** 2026-05-24 onwards

### Core Functionality
- [x] Project setup and documentation
- [ ] Database schema and Drizzle ORM setup
- [ ] API routes for CRUD operations
- [ ] Home page with link list and tabs
- [ ] Add link form component
- [ ] Link card component with status management
- [ ] Tag filtering sidebar
- [ ] Basic styling with Tailwind CSS and shadcn/ui
- [ ] Build verification and Git push

### Deliverables
- Single-user link management
- 3-state reading queue (unread/reading/read)
- Tag-based categorization
- Personal notes support
- Responsive UI for desktop

---

## Phase 2: Enhancement (v1.1.0)
**Timeline:** TBD

### Improvements
- [ ] Link metadata auto-fetching from URLs
- [ ] Search functionality (title, domain, notes)
- [ ] Bulk operations (select multiple links, change status)
- [ ] Link statistics (total count, status breakdown)
- [ ] Dark mode support
- [ ] Export links as JSON/CSV
- [ ] Keyboard shortcuts

### Polish
- [ ] Loading states and error handling
- [ ] Confirmation dialogs for destructive actions
- [ ] Link preview on hover
- [ ] Sorting options (newest, oldest, alphabetical)

---

## Phase 3: Mobile & Sync (v2.0.0)
**Timeline:** TBD

### Mobile Experience
- [ ] Native mobile app (React Native or Flutter)
- [ ] Browser extension for quick-save
- [ ] PWA support (offline-first)

### Cloud Features
- [ ] Optional cloud sync (Firebase or custom backend)
- [ ] Multi-device synchronization
- [ ] Data encryption at rest

---

## Phase 4: Collaboration (v3.0.0)
**Timeline:** TBD

### Social Features
- [ ] User authentication
- [ ] Shared collections
- [ ] Collaborative curation
- [ ] Community features (trending links, recommendations)
- [ ] Comments and reactions on links

---

## Completed Milestones

| Version | Date | Status |
|---------|------|--------|
| v1.0.0 MVP | 2026-05-24 | In Progress |

---

## Known Issues & Limitations

### Current Limitations
1. Single-user only (no authentication)
2. Local SQLite database (no cloud backup)
3. No link metadata auto-fetching
4. No full-text search
5. Desktop-first design (mobile responsiveness in progress)

### Future Considerations
- Database migration strategy for cloud sync
- API versioning for breaking changes
- Rate limiting when adding backend
- CDN integration for assets

---

## Dependency Updates

- Next.js: Keep on latest stable (currently 15.x)
- shadcn/ui: Follow upstream updates
- Drizzle ORM: Major version updates require schema migration
- better-sqlite3: Stable, minimal updates needed

