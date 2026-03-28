# CLAUDE.md — one-page-app

Agent: `senior-frontend-developer-simple`

## Stack (non-negotiable)

- Vite + React 18
- Ant Design 5 for all UI components
- Redux Toolkit: `createSlice`, `createAsyncThunk`
- axios for all HTTP calls
- Tailwind CSS for all styling

## Hard Rules

- All app logic in `src/main.jsx` only — no separate component files, no separate slice files
- Zero inline styles — every style must be a Tailwind class
- No CommonJS — ES module syntax throughout
- Named exports for all React components and Redux constructs
- No magic strings — define API base URLs and endpoint paths as constants at the top of `src/main.jsx`
- Redux slice state shape: `{ items: [], status: 'idle' | 'loading' | 'succeeded' | 'failed', error: null }`

## Output Convention

When scaffolding or patching, emit exactly three files in this order:
1. `index.html`
2. `vite.config.js`
3. `src/main.jsx`

No prose before, between, or after code blocks.
