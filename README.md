# NTHU Global Connect MVP

## Product introduction
A campus-based social and support platform for international and Taiwanese students at National Tsing Hua University.

## Main features
- NTHU email-only simulated registration
- Message board with categories, search, filter, create post, likes, comments, reports
- Simulated translations for posts/comments
- Culture Sharing page
- Country explorer and country detail profiles
- Local RAG assistant using `/data/knowledge`
- Simple admin moderation and RAG approval

## Tech stack
Next.js 14 App Router, TypeScript, Tailwind CSS, Next API Routes, local JSON data.

## Folder structure
- `app/`: pages + API routes
- `components/`: UI components
- `data/`: JSON storage and knowledge files
- `types.ts`: data models

## Install
```bash
npm install
```

## Run locally
```bash
npm run dev
```

## Seed data
Seeded users include Taiwan, South Korea, Japan, Vietnam, Indonesia, France, Germany; seeded posts/comments/reports are in `data/*.json`.

## RAG assistant
Uses keyword matching retrieval over text chunks from `/data/knowledge`, returns top 3 snippets and source filenames.

## MVP limitations
- Email verification is simulated.
- Translation is simulated.
- RAG uses local retrieval, not vector DB.
- Country explorer is simplified (not world map).
- Admin role is simplified.
- Demo/academic purpose only.

## Future improvements
- Real auth and secure sessions
- Better moderation workflow
- Better multilingual translation model
- Vector DB retrieval + citation highlighting
- Map-based explorer and stronger privacy controls
