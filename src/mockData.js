// Simple mock weather data shaped like OpenWeatherMap current weather response
export function getMockWeather(city) {
  const nowTemp = 18 + Math.round(Math.random() * 10 - 5)
  const descriptions = ['clear sky', 'few clouds', 'scattered clouds', 'light rain', 'moderate rain']
  const desc = descriptions[Math.floor(Math.random() * descriptions.length)]
  const iconMap = {
    'clear sky': '01d',
    'few clouds': '02d',
    'scattered clouds': '03d',
    'light rain': '10d',
    'moderate rain': '10d'
  }

  return {
    coord: { lon: 0, lat: 0 },
    weather: [
      {
        id: 800,
        main: 'Clear',
        description: desc,
        icon: iconMap[desc] || '01d'
      }
    ],
    base: 'stations',
    main: {
      temp: nowTemp,
      feels_like: nowTemp - 1,
      temp_min: nowTemp - 2,
      temp_max: nowTemp + 2,
      pressure: 1012,
      humidity: 65
    },
    visibility: 10000,
    wind: { speed: +(1 + Math.random() * 5).toFixed(1), deg: 220 },
    clouds: { all: 20 },
    dt: Date.now() / 1000,
    sys: { country: 'XX', sunrise: 0, sunset: 0 },
    timezone: 0,
    id: 0,
    name: city,
    cod: 200
  }
}
