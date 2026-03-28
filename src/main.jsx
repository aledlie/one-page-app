import React, { useEffect } from 'react'
import ReactDOM from 'react-dom/client'
import { configureStore, createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { Provider, useDispatch, useSelector } from 'react-redux'
import { List, Card, Spin, Alert, Typography } from 'antd'
import axios from 'axios'
import 'antd/dist/reset.css'
import './index.css'

const POKE_API_BASE = 'https://pokeapi.co/api/v2'
const POKEMON_LIST_ENDPOINT = `${POKE_API_BASE}/pokemon`
const POKEMON_LIST_LIMIT = 20
const SPRITE_BASE = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon'

const extractId = (url) => url.split('/').filter(Boolean).pop()
const spriteUrl = (id) => `${SPRITE_BASE}/${id}.png`

export const fetchPokemon = createAsyncThunk('pokemon/fetchAll', async () => {
  const { data } = await axios.get(POKEMON_LIST_ENDPOINT, {
    params: { limit: POKEMON_LIST_LIMIT },
  })
  return data.results.map((p) => {
    const id = extractId(p.url)
    return { id, name: p.name, sprite: spriteUrl(id) }
  })
})

const pokemonSlice = createSlice({
  name: 'pokemon',
  initialState: { items: [], status: 'idle', error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchPokemon.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(fetchPokemon.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.items = action.payload
      })
      .addCase(fetchPokemon.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error.message
      })
  },
})

const store = configureStore({ reducer: { pokemon: pokemonSlice.reducer } })

export const PokemonApp = () => {
  const dispatch = useDispatch()
  const { items, status, error } = useSelector((state) => state.pokemon)

  useEffect(() => {
    if (status === 'idle') dispatch(fetchPokemon())
  }, [status, dispatch])

  if (status === 'loading') {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Spin size="large" />
      </div>
    )
  }

  if (status === 'failed') {
    return (
      <div className="p-8">
        <Alert type="error" message="Failed to load Pokémon" description={error} showIcon />
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <Typography.Title level={2} className="mb-6">
        Pokédex
      </Typography.Title>
      <List
        grid={{ gutter: 16, xs: 2, sm: 3, md: 4 }}
        dataSource={items}
        renderItem={(pokemon) => (
          <List.Item>
            <Card
              hoverable
              cover={
                <img
                  src={pokemon.sprite}
                  alt={pokemon.name}
                  className="w-24 h-24 mx-auto mt-4 object-contain"
                />
              }
            >
              <Card.Meta
                title={
                  <span className="capitalize text-center block">{pokemon.name}</span>
                }
              />
            </Card>
          </List.Item>
        )}
      />
    </div>
  )
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <PokemonApp />
  </Provider>
)
