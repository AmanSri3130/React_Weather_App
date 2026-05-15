import {
  FiBell,
  FiCalendar,
  FiCloud,
  FiHeart,
  FiHome,
  FiLogOut,
  FiMap,
  FiSettings,
} from 'react-icons/fi'

const links = [
  { label: 'Dashboard', href: '#dashboard', icon: FiHome, active: true },
  { label: 'Forecast', href: '#forecast', icon: FiCalendar },
  { label: 'Maps', href: '#maps', icon: FiMap },
  { label: 'Favorites', href: '#favorites', icon: FiHeart },
  { label: 'Alerts', href: '#alerts', icon: FiBell },
  { label: 'Settings', href: '#settings', icon: FiSettings },
]

function Sidebar() {
  return (
    <aside className="sidebar" aria-label="Weather navigation">
      <div className="brand">
        <FiCloud aria-hidden="true" />
        <span>Weatherly</span>
      </div>

      <nav>
        {links.map(({ active, href, icon, label }) => {
          const LinkIcon = icon

          return (
            <a className={active ? 'active' : ''} href={href} key={label}>
              <LinkIcon aria-hidden="true" />
              {label}
            </a>
          )
        })}
      </nav>

      <div className="upgrade-card">
        <strong>Upgrade to Pro</strong>
        <p>Unlock premium features and remove ads</p>
        <button type="button">Upgrade Now</button>
      </div>

      <a className="sign-out" href="#sign-out">
        <FiLogOut aria-hidden="true" />
        Sign Out
      </a>
    </aside>
  )
}

export default Sidebar
