# one-page-app

A single-page Pokedex that fetches the first 20 Pokemon from the PokeAPI and displays them in a responsive card grid.

## Tech Stack

- React 18 + Vite 6
- Redux Toolkit (`createSlice`, `createAsyncThunk`)
- Ant Design 5 (UI components)
- Tailwind CSS 3 (layout and spacing)
- axios (HTTP)

## Install and Run

```bash
npm install
npm run dev      # dev server at http://localhost:5173
npm run build    # production build to dist/
npm run preview  # preview production build
```

## Project Structure

```
one-page-app/
  index.html        # Vite HTML entry shell
  vite.config.js    # Vite + React plugin config
  src/
    main.jsx        # entire app: Redux store, pokemon slice, PokemonApp component, mount
    index.css       # Tailwind base imports
```

All app logic lives in `src/main.jsx` — no separate component files, no separate slice files.

## Data Flow

1. `PokemonApp` mounts and dispatches `fetchPokemon` if status is `idle`
2. `fetchPokemon` (async thunk) hits `https://pokeapi.co/api/v2/pokemon?limit=20`
3. Response is mapped to `{ id, name, sprite }` and stored in the `pokemon` slice
4. Component reads `items`, `status`, and `error` from the Redux store and renders accordingly

## State Shape

```js
{
  pokemon: {
    items: [{ id, name, sprite }],
    status: 'idle' | 'loading' | 'succeeded' | 'failed',
    error: null | string
  }
}
```
