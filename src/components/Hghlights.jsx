import {
  WiHumidity,
  WiRain,
  WiRaindrops,
  WiStrongWind,
  WiSunrise,
  WiSunset,
  WiThermometer,
} from 'react-icons/wi'
import { FiEye } from 'react-icons/fi'

function Hghlights({
  feelsLike,
  humidity,
  precipitation,
  rainChance,
  sunrise,
  sunset,
  visibility,
  wind,
}) {
  const items = [
    { label: 'Feels Like', value: `${feelsLike} deg C`, icon: WiThermometer },
    { label: 'Wind', value: `${wind} km/h`, icon: WiStrongWind },
    { label: 'Humidity', value: `${humidity}%`, icon: WiHumidity },
    { label: 'Visibility', value: `${visibility} km`, icon: FiEye },
    { label: 'Precipitation', value: `${precipitation} mm`, icon: WiRain },
    { label: 'Chance of Rain', value: `${rainChance}%`, icon: WiRaindrops },
    { label: 'Sunrise', value: sunrise, icon: WiSunrise },
    { label: 'Sunset', value: sunset, icon: WiSunset },
  ]

  return (
    <section className="panel highlights" aria-labelledby="highlights-title">
      <h2 id="highlights-title">Today's Highlights</h2>

      <div className="metric-grid">
        {items.map(({ icon, label, value }) => {
          const MetricIcon = icon

          return (
            <article className="metric" key={label}>
              <MetricIcon aria-hidden="true" />
              <span>{label}</span>
              <strong>{value}</strong>
            </article>
          )
        })}
      </div>
    </section>
  )
}

export default Hghlights
