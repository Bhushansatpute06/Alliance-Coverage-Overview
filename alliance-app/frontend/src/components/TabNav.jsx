import { NavLink } from 'react-router-dom'

export default function TabNav() {
  return (
    <nav className="tabbar">
      <NavLink to="/coverage" className={({ isActive }) => `tabitem ${isActive ? 'on' : ''}`}>
        <span>🛡️</span>
        <span>Coverage</span>
      </NavLink>
      <NavLink to="/profile" className={({ isActive }) => `tabitem ${isActive ? 'on' : ''}`}>
        <span>👤</span>
        <span>Profile</span>
      </NavLink>
    </nav>
  )
}
