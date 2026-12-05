# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Educational repo: introductory TypeScript exercises for an Angular course (Fernando Herrera's Angular course, section 01). Vite is used only as a dev server/runner — there is no Angular code here.

## Commands

```bash
npm install       # install deps
npm run dev       # start Vite dev server
npm run build     # type-check (tsc) then production build
npm run preview   # serve the production build
npx tsc --noEmit  # type-check only (fast feedback loop)
```

No test runner and no linter are configured. Verification = `npx tsc --noEmit` + opening the dev server and reading the browser console.

## Architecture

- `src/main.ts` — entry point. It imports exactly one topic module at a time; the other imports are left commented out. **To switch exercises, comment/uncomment the `import './topics/NN-...'` line.** The file also renders "Hola Mundo" into `#app` in `index.html`.
- `src/topics/NN-name.ts` — one file per exercise, numbered in course order: basic types, object/interface, functions, homework types, destructuring (basic + function), import/export, classes, generics, decorators, optional chaining.
- `src/topics/04-homework-types.ts` — assignment to be completed by the student.
- `src/style.css` — minimal styling for the `#app` root.

Each topic file is a self-contained module that runs its demo code on import and logs to the console. Files end with `export {};` purely to turn them into ES modules so Vite includes them.

Topic files can import from each other: `07-import-export.ts` imports `Product` and `taxCalculation` from `06-function-destructuring.ts`. When editing a topic, check whether a later topic depends on its exports.

## Conventions

- TypeScript strict mode with `noUnusedLocals`, `noUnusedParameters`, and `noImplicitReturns` — an unused local or missing return path fails `npm run build`.
- Comments and exercise explanations are in Spanish; identifiers are in English.
- Much of the code is intentionally commented out to show alternative implementations and instructor notes. Do not delete commented-out blocks as "dead code" — they are the exercise material.
