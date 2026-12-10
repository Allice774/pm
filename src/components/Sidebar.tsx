
type SidebarProps = {
  activePage: string
  setActivePage: (page: string) => void
  onLogout: () => void
}

function Sidebar({
  activePage,
  setActivePage,
  onLogout
}: SidebarProps) {
  const menuItems = [
    { name: 'Dashboard', icon: '⌂' },
    { name: 'Inventory', icon: '▤' },
    { name: 'Stock Management', icon: '▣' },
    { name: 'Sales', icon: '◈' },
    { name: 'Prescriptions', icon: '♡' },
    { name: 'Expiry Management', icon: '✧' }
  ]

  return (
    <aside className="sidebar">
      <h2>💊 MediCare</h2>

      <p className="sidebar-label">MAIN MENU</p>

      <nav>
        {menuItems.map(item => (
          <a
            key={item.name}
            href="#"
            className={activePage === item.name ? 'active' : ''}
            onClick={event => {
              event.preventDefault()
              setActivePage(item.name)
            }}
          >
            <span className="nav-icon">{item.icon}</span>
            <span>{item.name}</span>
          </a>
        ))}
      </nav>

      <div className="sidebar-footer">
        <span>🌿</span>
        <p>Your pharmacy, organized.</p>
        <small>MediCare Management</small>
      </div>

      <button
        type="button"
        className="logout-button"
        onClick={onLogout}
      >
        ↪ Logout
      </button>
    </aside>
  )
}

export default Sidebar
