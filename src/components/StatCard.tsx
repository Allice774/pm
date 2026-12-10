
type StatCardProps = {
  title: string
  value: string
}

function StatCard({ title, value }: StatCardProps) {
  const icons: Record<string, string> = {
    'Total Medicines': '💊',
    "Today's Sales": '🧾',
    Prescriptions: '📋',
    'Low Stock Items': '📦'
  }

  return (
    <div className="card stat-card">
      <div className="stat-card-top">
        <h3>{title}</h3>
        <span className="stat-icon">
          {icons[title] || '✦'}
        </span>
      </div>

      <p>{value}</p>
      <span className="stat-caption">Pharmacy overview</span>
    </div>
  )
}

export default StatCard
