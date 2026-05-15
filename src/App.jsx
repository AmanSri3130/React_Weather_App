import { useEffect, useState } from 'react'
import './App.css'
import AirQuality from './components/AirQuality'
import FooterBar from './components/FooterBar'
import ForecastCards from './components/ForecastCards'
import Header from './components/Header'
import Hghlights from './components/Hghlights'
import HourlyChart from './components/HourlyChart'
import MapPanel from './components/MapPanel'
import Sidebar from './components/Sidebar'

const API_KEY = 'e70e4459485ff832934ad615bf41d174'
const BASE_URL = 'https://api.openweathermap.org/data/2.5'

const airQualityLabels = {
  1: 'Good',
  2: 'Fair',
  3: 'Moderate',
  4: 'Poor',
  5: 'Very poor',
}

function formatTime(timestamp, timezone) {
  return new Date((timestamp + timezone) * 1000).toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
    timeZone: 'UTC',
  })
}

function getDewPoint(temp, humidity) {
  return Math.round(temp - (100 - humidity) / 5)
}

function getForecastDays(items) {
  const days = new Map()

  items.forEach((item) => {
    const date = new Date(item.dt * 1000)
    const key = date.toLocaleDateString('en-US')

    if (!days.has(key)) {
      days.set(key, {
        day: date.toLocaleDateString('en-US', { weekday: 'short' }),
        icon: item.weather[0].main,
        high: Math.round(item.main.temp_max),
        low: Math.round(item.main.temp_min),
      })
      return
    }

    const day = days.get(key)
    day.high = Math.max(day.high, Math.round(item.main.temp_max))
    day.low = Math.min(day.low, Math.round(item.main.temp_min))
  })

  return Array.from(days.values()).slice(0, 4)
}

function getHourly(items) {
  return items.slice(0, 8).map((item) => ({
    time: new Date(item.dt * 1000).toLocaleTimeString('en-US', {
      hour: 'numeric',
      hour12: true,
    }),
    temp: Math.round(item.main.temp),
  }))
}

function buildWeatherData(current, forecast, airQuality) {
  const airScore = airQuality.list[0].main.aqi
  const main = current.weather[0].main
  const timezone = current.timezone ?? 0

  return {
    city: `${current.name}, ${current.sys.country}`,
    coordinates: current.coord,
    condition: current.weather[0].description,
    icon: main,
    temperature: Math.round(current.main.temp),
    feelsLike: Math.round(current.main.feels_like),
    humidity: current.main.humidity,
    wind: Math.round(current.wind.speed * 3.6),
    visibility: Math.round((current.visibility ?? 0) / 1000),
    pressure: current.main.pressure,
    cloudCover: current.clouds.all,
    dewPoint: getDewPoint(current.main.temp, current.main.humidity),
    sunrise: formatTime(current.sys.sunrise, timezone),
    sunset: formatTime(current.sys.sunset, timezone),
    precipitation: forecast.list[0]?.rain?.['3h'] ?? 0,
    rainChance: Math.round((forecast.list[0]?.pop ?? 0) * 100),
    airQuality: {
      score: airScore,
      index: airScore * 20,
      status: airQualityLabels[airScore] ?? 'Unknown',
    },
    hourly: getHourly(forecast.list),
    forecast: getForecastDays(forecast.list),
    updatedAt: new Date().toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    }),
  }
}

function App() {
  const [cityInput, setCityInput] = useState('Mumbai')
  const [city, setCity] = useState('Mumbai')
  const [weather, setWeather] = useState(null)
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    const controller = new AbortController()

    async function loadWeather() {
      setIsLoading(true)
      setError('')

      try {
        const currentResponse = await fetch(
          `${BASE_URL}/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`,
          { signal: controller.signal },
        )

        if (!currentResponse.ok) {
          throw new Error('City not found. Try another city name.')
        }

        const current = await currentResponse.json()
        const { lat, lon } = current.coord
        const params = `lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`

        const [forecastResponse, airResponse] = await Promise.all([
          fetch(`${BASE_URL}/forecast?${params}`, { signal: controller.signal }),
          fetch(`${BASE_URL}/air_pollution?${params}`, { signal: controller.signal }),
        ])

        if (!forecastResponse.ok || !airResponse.ok) {
          throw new Error('Weather data is not available right now.')
        }

        const [forecast, airQuality] = await Promise.all([
          forecastResponse.json(),
          airResponse.json(),
        ])

        setWeather(buildWeatherData(current, forecast, airQuality))
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message)
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false)
        }
      }
    }

    loadWeather()

    return () => controller.abort()
  }, [city])

  function handleSearch(event) {
    event.preventDefault()
    const nextCity = cityInput.trim()

    if (nextCity) {
      setCity(nextCity)
    }
  }

  return (
    <main className="app-shell">
      <Sidebar />

      <section className="dashboard" id="dashboard">
        <form className="top-search" onSubmit={handleSearch}>
          <input
            aria-label="Search city"
            placeholder="Search for city..."
            type="search"
            value={cityInput}
            onChange={(event) => setCityInput(event.target.value)}
          />
          <button type="submit" disabled={isLoading}>
            {isLoading ? 'Loading...' : 'Search'}
          </button>
        </form>

        {error && <p className="status-message error">{error}</p>}

        {weather && (
          <>
            <Header
              city={weather.city}
              condition={weather.condition}
              feelsLike={weather.feelsLike}
              icon={weather.icon}
              humidity={weather.humidity}
              sunrise={weather.sunrise}
              sunset={weather.sunset}
              temperature={weather.temperature}
              visibility={weather.visibility}
              wind={weather.wind}
            />

            <div className="dashboard-grid">
              <ForecastCards forecast={weather.forecast} />
              <HourlyChart data={weather.hourly} />
              <MapPanel city={weather.city} coordinates={weather.coordinates} />
              <AirQuality
                {...weather.airQuality}
                cloudCover={weather.cloudCover}
                dewPoint={weather.dewPoint}
                pressure={weather.pressure}
              />
              <Hghlights
                feelsLike={weather.feelsLike}
                humidity={weather.humidity}
                pressure={weather.pressure}
                precipitation={weather.precipitation}
                rainChance={weather.rainChance}
                sunrise={weather.sunrise}
                sunset={weather.sunset}
                visibility={weather.visibility}
                wind={weather.wind}
              />
            </div>

            <FooterBar city={weather.city} updatedAt={weather.updatedAt} />
          </>
        )}
      </section>
    </main>
  )
}

export default App
