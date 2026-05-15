function FooterBar({ city, updatedAt }) {
  return (
    <footer className="footer-bar">
      <span>Enable location access to get weather for your current location</span>
      <strong>
        {city} updated at {updatedAt}
      </strong>
    </footer>
  )
}

export default FooterBar
