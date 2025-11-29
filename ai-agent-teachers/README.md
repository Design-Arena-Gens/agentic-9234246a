![Nandini hero preview](./public/teacher-celebration.svg)

# Nandini – AI Copilot for Indian Primary Teachers

Nandini helps primary school teachers across India craft joyful lesson sparks, visual stories, and printable mini ebooks in minutes. The app is built with Next.js 16 (App Router), Tailwind CSS 4, and the OpenAI SDK.

## Features

- ✨ **Lesson Spark**: Generates NEP-aligned lesson journeys with hooks, differentiation, assessment nudges, and community extensions.
- 🎨 **Story Weaver**: Produces scene-by-scene visual storyboards with dialogue cues and participation prompts for classrooms.
- 📚 **Little Library**: Designs printable kids ebooks with chapter arcs, vocabulary bridges, and family engagement ideas.
- 🌏 **Culturally Rooted**: Prompts encourage local traditions, bilingual hints, and inclusive classroom strategies.
- ⚡️ **Markdown Output**: Copy-ready blocks for Google Docs, PPT, Canva, or WhatsApp.

## Local Development

1. Install dependencies:

```bash
npm run dev
```

2. Run the dev server:

```bash
npm run dev
```

3. Visit [http://localhost:3000](http://localhost:3000).

### Environment Variables

| Name              | Required | Description                                          |
| ----------------- | -------- | ---------------------------------------------------- |
| `OPENAI_API_KEY`  | optional | Live generation via OpenAI Chat Completions API      |

If no API key is provided, the app falls back to a bundled offline template so you can still preview the experience.

## Production Build

```bash
npm run lint
npm run build
```

## Deployment

Deploy to Vercel (requires `VERCEL_TOKEN`):

```bash
vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-9234246a
```
