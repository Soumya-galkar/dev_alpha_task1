# CelestAI — Premium AI Chatbot UI

A modern, dark luxury AI chatbot interface inspired by Claude, Perplexity, and premium SaaS products.

## Stack

- **React 19** + Vite
- **Tailwind CSS v4**
- **Framer Motion** — page load, sidebar, message, and hover animations
- **Lucide React** — icons

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Project Structure

```
src/
├── App.jsx                 # Main layout & chat state
├── main.jsx
├── index.css               # Theme tokens & global styles
└── components/
    ├── Sidebar.jsx         # Logo, new chat, conversations, profile
    ├── HeroSection.jsx     # Greeting & headline
    ├── PromptInput.jsx     # Pill input with attach & send
    ├── SuggestionChips.jsx # Quick-action chips
    ├── MessageList.jsx     # Chat messages with enter animation
    └── AmbientGlow.jsx     # Floating background glow
```

## Design Tokens

| Token     | Value     |
|-----------|-----------|
| Background | `#0A0A0A` |
| Card       | `#121212` |
| Accent     | `#8A6A4A` |
| Text       | `#F5F5F5` |
| Muted      | `#A0A0A0` |

## Features

- Fixed 280px sidebar with rounded 24px corners
- Time-aware greeting ("Good Evening, Anshul")
- 700px centered pill prompt input with brown gradient send button
- 6 suggestion chips with hover lift & glow
- Radial spotlight + ambient floating glow
- Fully responsive with mobile sidebar drawer
- Mock AI responses for demo interactions
