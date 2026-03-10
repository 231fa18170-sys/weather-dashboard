import React, { useState, useEffect } from 'react'
import WeatherCard from './WeatherCard'
import { getMockWeather } from '../mockData'

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY
const ENV_USE_MOCK = String(import.meta.env.VITE_USE_MOCK || 'false').toLowerCase() === 'true'

export default function WeatherDashboard() {
  const [city, setCity] = useState('')
  const [query, setQuery] = useState('')
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [useMock, setUseMock] = useState(ENV_USE_MOCK || !API_KEY)

  // useEffect: fetch weather when `query` changes (i.e., after a search)
  useEffect(() => {
    if (!query) return

    const controller = new AbortController()
    async function fetchWeather() {
      setLoading(true)
      setError(null)
      setWeather(null)
      try {
        if (useMock) {
          // simulate network latency
          await new Promise((res) => setTimeout(res, 600 + Math.random() * 800))
          const data = getMockWeather(query)
          setWeather(data)
          return
        }

        if (!API_KEY) {
          throw new Error('No API key set. Enable mock mode or set VITE_OPENWEATHER_API_KEY in .env')
        }
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
          query
        )}&units=metric&appid=${API_KEY}`
        const res = await fetch(url, { signal: controller.signal })
        if (!res.ok) {
          const body = await res.json().catch(() => ({}))
          throw new Error(body.message || `HTTP ${res.status}`)
        }
        const data = await res.json()
        setWeather(data)
      } catch (err) {
        if (err.name === 'AbortError') return
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchWeather()
    return () => controller.abort()
  }, [query, useMock])

  function handleSubmit(e) {
    e.preventDefault()
    const trimmed = city.trim()
    if (!trimmed) return
    setQuery(trimmed)
  }

  return (
    <div className="dashboard">
      <form onSubmit={handleSubmit} className="search">
        <input
          aria-label="City"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Enter city (e.g., London)"
        />
        <button type="submit">Search</button>
      </form>

      <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 12 }}>
        <label style={{ color: '#374151' }}>
          <input type="checkbox" checked={useMock} onChange={(e) => setUseMock(e.target.checked)} />
          {' '}Use mock data
        </label>
        <div style={{ color: '#9ca3af', fontSize: 13 }}>
          {useMock ? 'Demo mode (no network)' : API_KEY ? 'Using OpenWeather API' : 'No API key — enable mock to demo'}
        </div>
      </div>

      {/* Conditional rendering */}
      {loading && <div className="status">Loading...</div>}
      {error && <div className="status error">Error: {error}</div>}
      {!loading && !error && weather && <WeatherCard data={weather} />}

      {/* Helpful empty state */}
      {!loading && !error && !weather && (
        <div className="status">Search for a city to see current weather.</div>
      )}
    </div>
  )
}
