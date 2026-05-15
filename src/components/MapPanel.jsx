import { FiExternalLink, FiMapPin } from 'react-icons/fi'

function MapPanel({ city, coordinates }) {
  const lat = Number(coordinates.lat)
  const lon = Number(coordinates.lon)
  const delta = 0.16
  const bbox = [lon - delta, lat - delta, lon + delta, lat + delta].join(',')
  const mapUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat},${lon}`
  const externalUrl = `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lon}#map=12/${lat}/${lon}`

  return (
    <section className="panel map-panel" id="maps" aria-labelledby="map-title">
      <div className="panel-heading">
        <h2 id="map-title">
          <FiMapPin aria-hidden="true" />
          Map
        </h2>
        <a href={externalUrl} target="_blank" rel="noreferrer">
          Open
          <FiExternalLink aria-hidden="true" />
        </a>
      </div>

      <iframe
        title={`Map of ${city}`}
        src={mapUrl}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </section>
  )
}

export default MapPanel
