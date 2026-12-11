
import { useEffect, useState } from 'react'

import { testConnection } from './lib/testConnection'

import Sidebar from './components/Sidebar'

import Dashboard from './pages/Dashboard'
import Inventory from './pages/Inventory'
import StockManagement from './pages/StockManagement'
import Sales from './pages/Sales'
import Prescriptions from './pages/Prescriptions'
import ExpiryManagement from './pages/ExpiryManagement'

import './App.css'

function App() {
  const [activePage, setActivePage] = useState('Dashboard')

  useEffect(() => {
    testConnection()
  }, [])

  const renderPage = () => {
    switch (activePage) {
      case 'Dashboard':
        return <Dashboard />

      case 'Inventory':
        return <Inventory />

      case 'Stock Management':
        return <StockManagement />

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

      {/* CENTRED WEBSITE TITLE */}
      <header className="website-header">
        <h1>💊 MEDICARE 💊</h1>
        <p>PHARMACY MANAGEMENT SYSTEM</p>
      </header>

      {/* SIDEBAR AND PAGE CONTENT */}
      <div className="website-body">

        <Sidebar
          activePage={activePage}
          setActivePage={setActivePage}
          onLogout={() => {}}
        />

        <main className="main-content">
          {renderPage()}
        </main>

      </div>

    </div>
  )
}

export default App
