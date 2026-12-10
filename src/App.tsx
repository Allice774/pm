
import { useEffect, useState } from 'react'
import type { Session } from '@supabase/supabase-js'

import { supabase } from './lib/supabase'
import { testConnection } from './lib/testConnection'

import Sidebar from './components/Sidebar'
import Auth from './pages/Auth'

import Dashboard from './pages/Dashboard'
import Inventory from './pages/Inventory'
import StockManagement from './pages/StockManagement'
import Sales from './pages/Sales'
import Prescriptions from './pages/Prescriptions'
import ExpiryManagement from './pages/ExpiryManagement'

import './App.css'

function App() {
  const [activePage, setActivePage] = useState('Dashboard')
  const [session, setSession] = useState<Session | null>(null)
  const [checkingSession, setCheckingSession] = useState(true)

  useEffect(() => {
    testConnection()

    const checkSession = async () => {
      const { data, error } = await supabase.auth.getSession()

      if (!error) {
        setSession(data.session)
      }

      setCheckingSession(false)
    }

    checkSession()

    const {
      data: { subscription }
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session)
      setCheckingSession(false)
    })

    return () => {
      subscription.unsubscribe()
    }
  }, [])

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut()

    if (error) {
      alert(error.message)
    } else {
      setActivePage('Dashboard')
    }
  }

  const handleLogin = async () => {
    const { data } = await supabase.auth.getSession()
    setSession(data.session)
  }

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

  if (checkingSession) {
    return (
      <div className="auth-loading">
        <h2>💊 MediCare</h2>
        <p>Loading your pharmacy...</p>
      </div>
    )
  }

  if (!session) {
    return <Auth onLogin={handleLogin} />
  }

  return (
    <div className="app-container">
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
        onLogout={handleLogout}
      />

      <main className="main-content">
        {renderPage()}
      </main>
    </div>
  )
}

export default App
