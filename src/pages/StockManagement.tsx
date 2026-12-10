
import { useEffect, useState, type FormEvent } from 'react'
import Header from '../components/Header'
import { getMedicines, type Medicine } from '../services/medicineService'
import {
  getStockTransactions,
  updateStock,
  type StockTransaction
} from '../services/stockService'

function StockManagement() {
  const [medicines, setMedicines] = useState<Medicine[]>([])
  const [transactions, setTransactions] = useState<StockTransaction[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const [medicineId, setMedicineId] = useState('')
  const [quantity, setQuantity] = useState('')
  const [type, setType] = useState<'IN' | 'OUT'>('IN')
  const [notes, setNotes] = useState('')

  // Load medicines and transaction history
  const loadData = async () => {
    setLoading(true)
    setError('')

    const errors: string[] = []

    try {
      const medicineData = await getMedicines()
      setMedicines(medicineData)
      console.log('Medicines loaded:', medicineData)
    } catch (err) {
      console.error('Medicine loading error:', err)
      errors.push(
        `Medicines: ${err instanceof Error ? err.message : String(err)}`
      )
    }

    try {
      const transactionData = await getStockTransactions()
      setTransactions(transactionData)
      console.log('Transactions loaded:', transactionData)
    } catch (err) {
      console.error('Transaction loading error:', err)
      errors.push(
        `Transactions: ${err instanceof Error ? err.message : String(err)}`
      )
    }

    if (errors.length > 0) {
      setError(errors.join(' | '))
    }

    setLoading(false)
  }

  useEffect(() => {
    loadData()
  }, [])

  // Add or remove stock
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    setError('')
    setSuccess('')

    try {
      if (!medicineId) {
        throw new Error('Please select a medicine')
      }

      const selectedQuantity = Number(quantity)

      if (!Number.isInteger(selectedQuantity) || selectedQuantity <= 0) {
        throw new Error('Enter a valid quantity')
      }

      console.log('Stock update started:', {
        medicineId,
        quantity: selectedQuantity,
        type,
        notes
      })

      const result = await updateStock(
        medicineId,
        selectedQuantity,
        type,
        notes
      )

      console.log('Stock update successful:', result)

      setQuantity('')
      setNotes('')
      setMedicineId('')

      await loadData()

      setSuccess(
        type === 'IN'
          ? 'Stock added successfully!'
          : 'Stock removed successfully!'
      )

    } catch (err: unknown) {
      console.error('FULL STOCK UPDATE ERROR:', err)

      if (err instanceof Error) {
        setError(err.message)
      } else if (typeof err === 'object' && err !== null) {
        const dbError = err as {
          message?: string
          details?: string
          hint?: string
          code?: string
        }

        setError(
          [
            dbError.message,
            dbError.details,
            dbError.hint,
            dbError.code
          ].filter(Boolean).join(' | ') || 'Unknown stock update error'
        )
      } else {
        setError(String(err))
      }
    }
  }

  return (
    <>
      <Header
        title="Stock Management"
        description="Add stock, remove stock and monitor stock transactions."
      />

      {/* Update Stock */}
      <div className="card">
        <h2>Update Stock</h2>
        <p>Manage medicine stock entering and leaving the pharmacy.</p>

        <form onSubmit={handleSubmit}>
          <label>Select Medicine</label>

          <select
            value={medicineId}
            onChange={(e) => setMedicineId(e.target.value)}
            required
          >
            <option value="">Choose a medicine</option>

            {medicines.map((medicine) => (
              <option key={medicine.id} value={medicine.id}>
                {medicine.name} (Available: {medicine.quantity})
              </option>
            ))}
          </select>

          <label>Transaction Type</label>

          <select
            value={type}
            onChange={(e) => setType(e.target.value as 'IN' | 'OUT')}
          >
            <option value="IN">Stock IN - Add Stock</option>
            <option value="OUT">Stock OUT - Remove Stock</option>
          </select>

          <label>Quantity</label>

          <input
            type="number"
            min="1"
            step="1"
            placeholder="Enter quantity"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            required
          />

          <label>Notes (Optional)</label>

          <input
            type="text"
            placeholder="Enter transaction notes"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />

          <button
            type="submit"
            className="primary-button"
            disabled={loading || medicines.length === 0}
          >
            {type === 'IN' ? '+ Add Stock' : '- Remove Stock'}
          </button>
        </form>

        {error && (
          <p style={{ color: 'red', marginTop: '12px' }}>
            {error}
          </p>
        )}

        {success && (
          <p style={{ color: 'green', marginTop: '12px' }}>
            {success}
          </p>
        )}
      </div>

      {/* Current Stock */}
      <div className="card">
        <h2>Current Stock</h2>

        {loading ? (
          <p>Loading stock...</p>
        ) : medicines.length === 0 ? (
          <p>No medicines found. Add medicines in Inventory first.</p>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table>
              <thead>
                <tr>
                  <th>Medicine Name</th>
                  <th>Category</th>
                  <th>Available Quantity</th>
                </tr>
              </thead>

              <tbody>
                {medicines.map((medicine) => (
                  <tr key={medicine.id}>
                    <td>{medicine.name}</td>
                    <td>{medicine.category}</td>
                    <td>{medicine.quantity}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Transaction History */}
      <div className="card">
        <h2>Stock Transaction History</h2>

        {loading ? (
          <p>Loading transactions...</p>
        ) : transactions.length === 0 ? (
          <p>No stock transactions found.</p>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table>
              <thead>
                <tr>
                  <th>Medicine</th>
                  <th>Type</th>
                  <th>Quantity</th>
                  <th>Notes</th>
                  <th>Date</th>
                </tr>
              </thead>

              <tbody>
                {transactions.map((transaction) => {
                  const medicine = medicines.find(
                    (item) => item.id === transaction.medicine_id
                  )

                  return (
                    <tr key={transaction.id}>
                      <td>
                        {medicine?.name ?? transaction.medicine_id}
                      </td>

                      <td>
                        {transaction.transaction_type === 'IN'
                          ? 'Stock IN'
                          : 'Stock OUT'}
                      </td>

                      <td>{transaction.quantity}</td>

                      <td>{transaction.notes || '-'}</td>

                      <td>
                        {transaction.created_at
                          ? new Date(
                              transaction.created_at
                            ).toLocaleString()
                          : '-'}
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
  )
}

export default StockManagement
