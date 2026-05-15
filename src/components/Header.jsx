import {
  WiCloud,
  WiDayCloudy,
  WiDaySunny,
  WiFog,
  WiHumidity,
  WiRain,
  WiSnow,
  WiStrongWind,
  WiSunrise,
  WiSunset,
  WiThunderstorm,
} from 'react-icons/wi'
import { FiEye, FiMapPin } from 'react-icons/fi'

const icons = {
  Clear: WiDaySunny,
  Clouds: WiDayCloudy,
  Drizzle: WiRain,
  Fog: WiFog,
  Haze: WiFog,
  Mist: WiFog,
  Rain: WiRain,
  Snow: WiSnow,
  Thunderstorm: WiThunderstorm,
}

function Header({
  city,
  condition,
  feelsLike,
  humidity,
  icon,
  sunrise,
  sunset,
  temperature,
  visibility,
  wind,
}) {
  const WeatherIcon = icons[icon] ?? WiCloud

  return (
    <section className="weather-hero">
      <div className="city-line">
        <FiMapPin aria-hidden="true" />
        <h1>{city}</h1>
      </div>

      <p className="date-line">
        {new Date().toLocaleDateString('en-US', {
          weekday: 'long',
          day: 'numeric',
          month: 'long',
          year: 'numeric',
        })}
      </p>

      <div className="hero-main">
        <WeatherIcon aria-hidden="true" />
        <strong>{temperature} deg C</strong>
      </div>

      <h2>{condition}</h2>
      <p className="muted">Feels like {feelsLike} deg C</p>

      <div className="hero-strip">
        <span>
          <WiSunrise aria-hidden="true" />
          Sunrise <strong>{sunrise}</strong>
        </span>
        <span>
          <WiSunset aria-hidden="true" />
          Sunset <strong>{sunset}</strong>
        </span>
        <span>
          <WiStrongWind aria-hidden="true" />
          Wind <strong>{wind} km/h</strong>
        </span>
        <span>
          <WiHumidity aria-hidden="true" />
          Humidity <strong>{humidity}%</strong>
        </span>
        <span>
          <FiEye aria-hidden="true" />
          Visibility <strong>{visibility} km</strong>
        </span>
      </div>
    </section>
  )
}

export default Header
