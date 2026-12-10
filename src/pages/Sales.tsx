
import { useEffect, useState, type FormEvent } from 'react'
import Header from '../components/Header'
import { getMedicines, type Medicine } from '../services/medicineService'
import { getSales, addSale, type Sale } from '../services/salesService'

function Sales() {
  const [medicines, setMedicines] = useState<Medicine[]>([])
  const [sales, setSales] = useState<Sale[]>([])
  const [medicineId, setMedicineId] = useState('')
  const [quantity, setQuantity] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [salesError, setSalesError] = useState('')

  const loadData = async () => {
    setLoading(true)
    setError('')
    setSalesError('')

    try {
      const medicineData = await getMedicines()
      setMedicines(medicineData)
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Failed to load medicines'
      )
    }

    try {
      const salesData = await getSales()
      setSales(salesData)
    } catch (err) {
      setSalesError(
        err instanceof Error ? err.message : 'Failed to load sales'
      )
    }

    setLoading(false)
  }

  useEffect(() => {
    loadData()
  }, [])

  const selectedMedicine = medicines.find(
    medicine => medicine.id === medicineId
  )

  const totalAmount =
    selectedMedicine && quantity
      ? Number(quantity) * selectedMedicine.price
      : 0

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (!selectedMedicine || !selectedMedicine.id) {
      setError('Please select a medicine')
      return
    }

    if (
      Number(quantity) <= 0 ||
      Number(quantity) > selectedMedicine.quantity
    ) {
      setError('Please enter a valid quantity within available stock')
      return
    }

    try {
      setError('')

      await addSale({
        medicine_id: selectedMedicine.id,
        medicine_name: selectedMedicine.name,
        quantity: Number(quantity),
        unit_price: selectedMedicine.price,
        total_amount: totalAmount
      })

      alert('Sale recorded successfully!')

      setMedicineId('')
      setQuantity('')

      await loadData()
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Failed to record sale'
      )
    }
  }

  return (
    <>
      <Header
        title="Sales Management"
        description="Track pharmacy sales and transactions."
      />

      <div className="card">
        <h2>Sales Overview</h2>
        <p>Manage customer purchases and generate bills.</p>

        <h3>New Sale</h3>

        {loading ? (
          <p>Loading data...</p>
        ) : (
          <form onSubmit={handleSubmit}>
            <label>Select Medicine</label>

            <select
              value={medicineId}
              onChange={e => setMedicineId(e.target.value)}
              required
            >
              <option value="">Choose Medicine</option>

              {medicines.map(medicine => (
                <option
                  key={medicine.id}
                  value={medicine.id}
                  disabled={medicine.quantity <= 0}
                >
                  {medicine.name} - Stock: {medicine.quantity} - ₹{medicine.price}
                </option>
              ))}
            </select>

            {medicines.length === 0 && (
              <p>No medicines available. Add medicines in Inventory first.</p>
            )}

            <label>Quantity</label>

            <input
              type="number"
              min="1"
              max={selectedMedicine?.quantity}
              placeholder="Enter quantity"
              value={quantity}
              onChange={e => setQuantity(e.target.value)}
              required
            />

            {selectedMedicine && (
              <div>
                <p>Medicine: {selectedMedicine.name}</p>
                <p>Available Stock: {selectedMedicine.quantity}</p>
                <p>Unit Price: ₹{selectedMedicine.price}</p>
                <h3>Total Amount: ₹{totalAmount.toFixed(2)}</h3>
              </div>
            )}

            <button
              type="submit"
              className="primary-button"
              disabled={
                !selectedMedicine ||
                !quantity ||
                Number(quantity) <= 0 ||
                Number(quantity) > (selectedMedicine?.quantity ?? 0)
              }
            >
              + Complete Sale
            </button>
          </form>
        )}

        {error && <p style={{ color: 'red' }}>{error}</p>}
      </div>

      <div className="card">
        <h2>Sales History</h2>

        {salesError && (
          <p style={{ color: 'red' }}>{salesError}</p>
        )}

        {loading ? (
          <p>Loading sales...</p>
        ) : sales.length === 0 ? (
          <p>No sales recorded yet.</p>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table>
              <thead>
                <tr>
                  <th>Medicine</th>
                  <th>Quantity</th>
                  <th>Unit Price</th>
                  <th>Total Amount</th>
                  <th>Date</th>
                </tr>
              </thead>

              <tbody>
                {sales.map(sale => (
                  <tr key={sale.id}>
                    <td>{sale.medicine_name}</td>
                    <td>{sale.quantity}</td>
                    <td>₹{sale.unit_price}</td>
                    <td>₹{sale.total_amount}</td>
                    <td>
                      {sale.sold_at
                        ? new Date(sale.sold_at).toLocaleDateString()
                        : '-'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  )
}

export default Sales
