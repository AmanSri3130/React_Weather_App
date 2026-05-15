import {
  WiCloud,
  WiDaySunny,
  WiFog,
  WiRain,
  WiSnow,
  WiThunderstorm,
} from 'react-icons/wi'

const icons = {
  Clear: WiDaySunny,
  Clouds: WiCloud,
  Drizzle: WiRain,
  Fog: WiFog,
  Haze: WiFog,
  Mist: WiFog,
  Rain: WiRain,
  Snow: WiSnow,
  Thunderstorm: WiThunderstorm,
}

function ForecastCards({ forecast }) {
  return (
    <section className="panel forecast-panel" id="forecast" aria-labelledby="forecast-title">
      <div className="panel-heading">
        <h2 id="forecast-title">{forecast.length}-Day Forecast</h2>
        <a href="#forecast">View all</a>
      </div>

      <div className="forecast-list">
        {forecast.map((item, index) => {
          const Icon = icons[item.icon] ?? WiCloud

          return (
            <article className={index === 0 ? 'forecast-card active' : 'forecast-card'} key={item.day}>
              <span>{item.day}</span>
              <Icon aria-hidden="true" />
              <strong>{item.high} deg</strong>
              <small>{item.low} deg</small>
            </article>
          )
        })}
      </div>
    </section>
  )
}

export default ForecastCards
