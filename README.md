# LexNotes

LexNotes is a student-built home for law school study notes. It helps students find, share, and discuss course resources by university, course, semester, and subject—without digging through scattered WhatsApp groups or confusing Google Drive folders during exam season.

> **Work in progress:** LexNotes is an early MVP. The current experience uses local mock data and browser storage; it is not connected to an account system or a shared backend.

## MVP features

- Browse a seeded library of law notes with college, course, semester, and subject filters.
- Search by title, subject, topic, and note description.
- Open a note for its summary, syllabus tags, and study metadata.
- Upvote resources and add questions or comments to a note.
- Submit a note through a guided upload form. The selected file is simulated; the app stores its name and metadata, not its contents.
- Keep newly added notes, upvotes, and discussions across refreshes using `localStorage`.
- Use the responsive interface on desktop and mobile.

## Tech stack

- React and TypeScript
- Vite
- Tailwind CSS 4
- Lucide React
- Browser `localStorage` for MVP persistence

## Run locally

Requirements: Node.js 20.19+ (or 22.12+) and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. To create and preview a production build:

```bash
npm run build
npm run preview
```

Run the configured linter with:

```bash
npm run lint
```

## Roadmap

- Connect a backend for shared note and discussion storage.
- Add student accounts, attribution, and moderation tools.
- Support secure file uploads and real document previews/downloads.
- Expand the syllabus catalog and improve note discovery.
- Gather feedback from law students and iterate on accessibility and mobile usability.

LexNotes is an active work in progress. Contributions, feedback, and ideas from the law student community are welcome.
