
import { useState } from 'react'
import Sidebar from './components/Sidebar'
import Dashboard from './pages/Dashboard'
import Inventory from './pages/Inventory'
import Sales from './pages/Sales'
import Prescriptions from './pages/Prescriptions'
import ExpiryManagement from './pages/ExpiryManagement'
import './App.css'

function App() {
  const [activePage, setActivePage] = useState('Dashboard')

  const renderPage = () => {
    switch (activePage) {
      case 'Dashboard':
        return <Dashboard />

      case 'Inventory':
        return <Inventory />

      case 'Sales':
        return <Sales />

      case 'Prescriptions':
        return <Prescriptions />

      case 'Expiry Management':
        return <ExpiryManagement />

      default:
        return <Dashboard />
    }
  }

  return (
    <div className="app-container">
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
      />

      <main className="main-content">
        {renderPage()}
      </main>
    </div>
  )
}

export default App
