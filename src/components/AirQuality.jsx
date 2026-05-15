import { FiCloud, FiDroplet, FiSun } from 'react-icons/fi'

function AirQuality({ cloudCover, dewPoint, index, pressure, score, status }) {
  return (
    <section className="panel air-quality" aria-labelledby="air-title">
      <div className="air-meter">
        <h2 id="air-title">Air Quality</h2>
        <div className="gauge" style={{ '--score': `${index}%` }}>
          <span>{score}</span>
          <small>{status}</small>
        </div>
      </div>

      <div className="air-details">
        <p>
          <FiSun aria-hidden="true" />
          UV Index <strong>N/A</strong>
        </p>
        <p>
          <FiDroplet aria-hidden="true" />
          Pressure <strong>{pressure} hPa</strong>
        </p>
        <p>
          <FiDroplet aria-hidden="true" />
          Dew Point <strong>{dewPoint} deg C</strong>
        </p>
        <p>
          <FiCloud aria-hidden="true" />
          Cloud Cover <strong>{cloudCover}%</strong>
        </p>
      </div>
    </section>
  )
}

export default AirQuality
