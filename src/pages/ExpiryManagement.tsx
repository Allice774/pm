
import { useEffect, useState } from 'react'
import Header from '../components/Header'
import { getMedicines, type Medicine } from '../services/medicineService'

function ExpiryManagement() {
  const [medicines, setMedicines] = useState<Medicine[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const loadMedicines = async () => {
    try {
      setLoading(true)
      setError('')

      const data = await getMedicines()
      setMedicines(data)
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Failed to load expiry details'
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadMedicines()
  }, [])

  const today = new Date().toISOString().split('T')[0]

  const thirtyDaysLater = new Date()
  thirtyDaysLater.setDate(thirtyDaysLater.getDate() + 30)

  const expiryLimit = thirtyDaysLater.toISOString().split('T')[0]

  const expiredMedicines = medicines.filter(
    medicine => medicine.expiry_date < today
  )

  const expiringSoon = medicines.filter(
    medicine =>
      medicine.expiry_date >= today &&
      medicine.expiry_date <= expiryLimit
  )

  const safeMedicines = medicines.filter(
    medicine => medicine.expiry_date > expiryLimit
  )

  const getStatus = (expiryDate: string) => {
    if (expiryDate < today) return 'Expired'
    if (expiryDate <= expiryLimit) return 'Expiring Soon'
    return 'Safe'
  }

  return (
    <>
      <Header
        title="Expiry Management"
        description="Monitor medicines approaching their expiry dates."
      />

      {/* Expiry Overview */}

      <div className="card">
        <div className="expiry-heading">
          <div>
            <h2>🌿 Expiry Monitoring</h2>
            <p>
              Keep track of medicine expiry dates and maintain
              pharmacy safety.
            </p>
          </div>

          <span className="expiry-decoration">✧</span>
        </div>

        {error && (
          <p style={{ color: 'red' }}>
            {error}
          </p>
        )}

        {loading ? (
          <p>Loading expiry details...</p>
        ) : (
          <>
            {/* Expiry Summary Cards */}

            <div className="stats-grid">

              <div className="card expiry-stat expired-card">
                <span className="expiry-icon">⚠️</span>

                <h3>Expired Medicines</h3>

                <h2>
                  {expiredMedicines.length}
                </h2>

                <span className="expiry-caption">
                  Past expiry date
                </span>
              </div>

              <div className="card expiry-stat warning-card">
                <span className="expiry-icon">⌛</span>

                <h3>Expiring Soon</h3>

                <h2>
                  {expiringSoon.length}
                </h2>

                <span className="expiry-caption">
                  Within 30 days
                </span>
              </div>

              <div className="card expiry-stat safe-card">
                <span className="expiry-icon">🛡️</span>

                <h3>Safe Medicines</h3>

                <h2>
                  {safeMedicines.length}
                </h2>

                <span className="expiry-caption">
                  More than 30 days remaining
                </span>
              </div>

            </div>

            {/* Medicine Expiry Details */}

            <div className="expiry-table-section">

              <div className="expiry-table-heading">
                <div>
                  <h2>Medicine Expiry Details</h2>
                  <p>
                    View the expiry status of all available medicines.
                  </p>
                </div>

                <button
                  type="button"
                  className="primary-button"
                  onClick={loadMedicines}
                  disabled={loading}
                >
                  ↻ Refresh Details
                </button>
              </div>

              {medicines.length === 0 ? (
                <div className="empty-state">
                  <span>💊</span>
                  <h3>No Medicines Found</h3>
                  <p>
                    Add medicines in Inventory to monitor their expiry dates.
                  </p>
                </div>
              ) : (
                <div className="expiry-table-wrapper">
                  <table>
                    <thead>
                      <tr>
                        <th>Medicine</th>
                        <th>Batch Number</th>
                        <th>Quantity</th>
                        <th>Expiry Date</th>
                        <th>Status</th>
                      </tr>
                    </thead>

                    <tbody>
                      {medicines.map(medicine => {
                        const status = getStatus(medicine.expiry_date)

                        return (
                          <tr key={medicine.id}>
                            <td className="medicine-name">
                              💊 {medicine.name}
                            </td>

                            <td>
                              {medicine.batch_number}
                            </td>

                            <td>
                              {medicine.quantity}
                            </td>

                            <td>
                              {medicine.expiry_date}
                            </td>

                            <td>
                              <span
                                className={`status-pill ${
                                  status === 'Expired'
                                    ? 'status-danger'
                                    : status === 'Expiring Soon'
                                    ? 'status-warning'
                                    : 'status-safe'
                                }`}
                              >
                                {status === 'Expired'
                                  ? '⚠ Expired'
                                  : status === 'Expiring Soon'
                                  ? '⌛ Expiring Soon'
                                  : '✓ Safe'}
                              </span>
                            </td>
                          </tr>
                        )
                      })}
                    </tbody>
                  </table>
                </div>
              )}

            </div>
          </>
        )}
      </div>
    </>
  )
}

export default ExpiryManagement
