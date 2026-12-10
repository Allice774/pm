
import Header from '../components/Header'
import StatCard from '../components/StatCard'

function Dashboard() {
  return (
    <>
      <Header
        title="Dashboard"
        description="Welcome to your Pharmacy Management System."
      />

      <div className="stat-grid">
        <StatCard title="Total Medicines" value="1,250" />
        <StatCard title="Today's Sales" value="₹12,500" />
        <StatCard title="Prescriptions" value="28" />
        <StatCard title="Low Stock Items" value="12" />
      </div>

      <div className="card">
        <h2>Quick Overview</h2>
        <p>Manage your pharmacy operations from one place.</p>
        <p>Use the sidebar to access inventory, sales, prescriptions and expiry management.</p>
      </div>
    </>
  )
}

export default Dashboard
