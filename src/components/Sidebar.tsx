
type SidebarProps = {
  activePage: string
  setActivePage: (page: string) => void
}

function Sidebar({ activePage, setActivePage }: SidebarProps) {
  const menuItems = [
    'Dashboard',
    'Inventory',
    'Stock Management',
    'Sales',
    'Prescriptions',
    'Expiry Management'
  ]

  return (
    <aside className="sidebar">
      <h2>💊 MediCare</h2>

      <nav>
        {menuItems.map((item) => (
          <a
            key={item}
            href="#"
            className={activePage === item ? 'active' : ''}
            onClick={(event) => {
              event.preventDefault()
              setActivePage(item)
            }}
          >
            {item}
          </a>
        ))}
      </nav>
    </aside>
  )
}

export default Sidebar
