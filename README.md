# Weather Dashboard (Vite + React)

A small frontend app demonstrating useEffect and conditional rendering to fetch and display current weather for a city.

Features
- Search by city name
- useEffect to trigger fetch when the search is submitted
- Conditional rendering for loading, error, and result states

Setup
1. Copy `.env.example` to `.env` and set your OpenWeatherMap API key:

   VITE_OPENWEATHER_API_KEY=YOUR_KEY_HERE

2. Install dependencies and run the dev server (PowerShell):

```powershell
npm install
npm run dev
```

3. Open the dev server URL shown in the terminal.

Notes
- This uses the OpenWeatherMap Current Weather API. Get a free API key at https://openweathermap.org/api.
- If you don't want to use a real API key, you can modify `src/components/WeatherDashboard.jsx` to use mocked data.
 - If you don't want to use a real API key, enable mock mode (no network) by creating a `.env` with:

    VITE_USE_MOCK=true

    Or toggle "Use mock data" in the UI. Mock mode uses generated example data so you can demo the UI without an API key.
