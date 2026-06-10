# Busta Regalo

**Busta Regalo** is a Single Page Application (SPA) that helps you calculate how much money to put in a gift envelope. Based on a few simple inputs — the type of event, your relationship with the recipient, and your region of Italy — the app applies a formula to suggest an appropriate amount.

🌐 **Live app:** [bustaregalo.it](https://bustaregalo.it)

---

## How it works

The app guides you through a short, pager-driven flow with no manual scrolling. Each screen collects one piece of information:

1. **Welcome** — introduction and start prompt
2. **Event type** — birthday, wedding, baptism, or other
3. **Importance** — how close you are to the recipient
4. **Region** — Nord, Centro, or Sud Italia
5. **Result** — a recommended amount in euros, calculated using a weighted multiplier formula

The final amount is computed as:

```
P = B × M_event × M_importance × M_region
```

where `B` is a base value of €10 per person and each multiplier reflects regional and social context.

---

## Tech stack

- [Preact](https://preactjs.com/) — lightweight UI library
- [Vite](https://vitejs.dev/) — fast build tooling
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS v4](https://tailwindcss.com/)

---

## Getting started

```bash
cd src
npm install
npm run dev
```

Other available scripts:

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Build for production (outputs to `dist/`) |
| `npm run preview` | Preview the production build locally |
| `npm run typecheck` | Run TypeScript type checking |

---

## Documentation as code

This project follows a **documentation as code** approach. Every feature is specified as a structured Markdown document before implementation, living alongside the source code in the [`docs/`](./docs/) directory.

Each document in `docs/` maps to a discrete feature or iteration, written as a formal specification (title, description, constraints, requirements). This ensures the intent behind every design decision is version-controlled, reviewable, and always in sync with the codebase.

This practice is used primarily to support **agentic, AI-assisted development**: the spec documents serve as precise, structured context that AI coding agents can consume to implement features consistently and correctly, without ambiguity.
