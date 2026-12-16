# Brevet Grade 9 English Academy

An interactive English course that takes Lebanese students **from zero to the official Grade 9 Brevet** exam. It follows
the CRDP Grade 9 curriculum, and an optional **Lebanese Bridge** adds Arabic explanations and warns about the mistakes
Arabic and French speakers make most often.

## Features

| Section                 | What the learner does                                                                                                                  |
| ----------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| **Zero to Brevet Path** | Six-stage roadmap (10 lessons) from phonics to reported speech, with example sentences read aloud and a mastery checklist.             |
| **Grammar Lab**         | Brevet-style drills (passive voice, contrast linkers, conditionals…) with explanations, plus the most common Lebanese/French mistakes. |
| **Reading Analysis**    | Exam-style passages with a glossary, read-aloud, and comprehension questions scored on submit.                                         |
| **Writing Studio**      | Four-paragraph essay editor with model hooks and thesis statements, a transition-phrase bank, and a live rubric estimate out of 10.    |
| **Mock Brevet Exam**    | Timed 10-minute, 100-point simulation that submits automatically when time runs out.                                                   |

Other behaviour:

- **Progress & XP** are saved in `localStorage`. Each exercise pays XP only once, so XP can't be farmed by repeating it.
  The mock exam pays only when you beat your best score.
- **Daily streak**: visiting on consecutive days extends it, and missing a day resets it.
- **Text-to-speech** in US or UK English through the Web Speech API.
- **Accessibility**: WAI-ARIA tabs with arrow-key navigation, labelled controls, visible focus rings, a skip link,
  live-region notifications, and support for `prefers-reduced-motion`.

## Tech stack

- [React 19](https://react.dev) with [Vite](https://vite.dev); each section is lazy-loaded
- [Tailwind CSS v4](https://tailwindcss.com) and [lucide-react](https://lucide.dev) icons
- [Vitest](https://vitest.dev), ESLint (flat config with React Hooks rules) and Prettier

## Getting started

Requires Node.js 20.19+ (22 recommended).

```bash
npm install
npm run dev        # start the dev server at http://localhost:5173
```

### Scripts

| Command           | Purpose                              |
| ----------------- | ------------------------------------ |
| `npm run dev`     | Development server with hot reload   |
| `npm run build`   | Production build into `dist/`        |
| `npm run preview` | Serve the production build locally   |
| `npm test`        | Run unit and content-integrity tests |
| `npm run lint`    | Lint with ESLint                     |
| `npm run format`  | Format with Prettier                 |
| `npm run check`   | Lint, test and build (what CI runs)  |

## Project structure

```
src/
├── App.jsx                 # App shell: header, readiness hero, tabs, lazy views
├── context/                # AcademyProvider: progress, XP rewards, toast, speech
├── hooks/                  # useProgress, useCountdown, useSpeech, useToast
├── lib/                    # Pure logic: scoring, essay rubric, streak, storage (unit-tested)
├── data/                   # Course content: curriculum, grammar, reading, writing, exam
├── components/             # Shared UI: Header, TabNav, Toast, ReadinessHero, primitives
└── features/               # One component per section (Roadmap, Grammar, Reading, Writing, Exam)
```

### Editing course content

All lessons and questions are plain JavaScript objects in `src/data/`. Every question needs a unique `id`, an `options`
array and a valid `correctIndex`. `npm test` checks this for you, along with id uniqueness across the course and the
mock exam's 100-point total.

## Deployment

`.github/workflows/ci.yml` lints, tests and builds every pull request and every push to `main`. Pushes to `main` are also
published to **GitHub Pages**. To turn this on, open **Settings → Pages** in the repository and set **Source** to
**GitHub Actions**.

Because the build uses relative asset paths (`base: './'`), `dist/` can be hosted from any sub-path or static host.
