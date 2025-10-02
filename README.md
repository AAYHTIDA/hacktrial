# Netflix-Style Streaming Frontend

This project is a **frontend-only** Netflix-style streaming web app built with React (Vite), TypeScript, and Tailwind CSS. It demonstrates UI/UX, responsiveness, and local state management for a streaming platform experience.

## Features
- Home/Browse page with hero carousel and grid of movie/series cards
- Title detail page with info, play/watchlist buttons
- Watchlist page (local state, no backend)
- Search and filter by genre/year/rating
- Player placeholder modal with controls
- Responsive grid (mobile/tablet/desktop)
- Dark theme by default
- Hover animations and keyboard accessibility
- Uses sample JSON data (no backend, no real content)

## Tech Stack
- [React (Vite)](https://vitejs.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [React Router](https://reactrouter.com/)
- [Zustand](https://zustand-demo.pmnd.rs/) (for local state)

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```
2. **Start development server:**
   ```bash
   npm run dev
   ```
3. **Open** [http://localhost:5173](http://localhost:5173) in your browser

## Project Structure
```
/frontend
  /src
    main.tsx
    App.tsx
    pages/
      Home.tsx
      TitleDetail.tsx
      Watchlist.tsx
    components/
      Header.tsx
      Footer.tsx
      TitleCard.tsx
      Carousel.tsx
      Player.tsx
    data/
      sampleTitles.json
  package.json
  tailwind.config.js
  postcss.config.js
  tsconfig.json
  README.md
```

## Notes
- **No backend, authentication, or real streaming implemented.**
- All images and videos are placeholders.
- For demo only. Do not use real copyrighted content.

---

Enjoy exploring the UI!
