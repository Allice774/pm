
import { useEffect, useState, type FormEvent } from 'react'
import Header from '../components/Header'
import {
  getMedicines,
  addMedicine,
  deleteMedicine,
  type Medicine
} from '../services/medicineService'

function Inventory() {
  const [medicines, setMedicines] = useState<Medicine[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [form, setForm] = useState({
    name: '',
    category: '',
    manufacturer: '',
    batch_number: '',
    quantity: '',
    price: '',
    expiry_date: ''
  })

  const loadMedicines = async () => {
    try {
      setLoading(true)
      setError('')
      const data = await getMedicines()
      setMedicines(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load medicines')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadMedicines()
  }, [])

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    try {
      setError('')

      await addMedicine({
        ...form,
        quantity: Number(form.quantity),
        price: Number(form.price)
      })

      setForm({
        name: '',
        category: '',
        manufacturer: '',
        batch_number: '',
        quantity: '',
        price: '',
        expiry_date: ''
      })

      await loadMedicines()
      alert('Medicine added successfully!')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add medicine')
    }
  }

  const handleDelete = async (id: string) => {
    try {
      setError('')
      await deleteMedicine(id)
      await loadMedicines()
      alert('Medicine deleted successfully!')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete medicine')
    }
  }

  return (
    <>
      <Header
        title="Medicine Inventory"
        description="Manage and monitor your medicine stock."
      />

      <div className="card">
        <h2>Inventory Management</h2>
        <p>View, add, update and manage available medicines.</p>

        <h3>Add New Medicine</h3>

        <form onSubmit={handleSubmit}>
          <input
            placeholder="Medicine Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />

          <input
            placeholder="Category"
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            required
          />

          <input
            placeholder="Manufacturer"
            value={form.manufacturer}
            onChange={(e) => setForm({ ...form, manufacturer: e.target.value })}
            required
          />

          <input
            placeholder="Batch Number"
            value={form.batch_number}
            onChange={(e) => setForm({ ...form, batch_number: e.target.value })}
            required
          />

          <input
            type="number"
            placeholder="Quantity"
            min="0"
            value={form.quantity}
            onChange={(e) => setForm({ ...form, quantity: e.target.value })}
            required
          />

          <input
            type="number"
            placeholder="Price"
            min="0"
            step="0.01"
            value={form.price}
            onChange={(e) => setForm({ ...form, price: e.target.value })}
            required
          />

          <label>Expiry Date</label>
          <input
            type="date"
            value={form.expiry_date}
            onChange={(e) => setForm({ ...form, expiry_date: e.target.value })}
            required
          />

          <button type="submit" className="primary-button">
            + Add Medicine
          </button>
        </form>

        {error && <p style={{ color: 'red' }}>{error}</p>}
      </div>

      <div className="card">
        <h2>Available Medicines</h2>

        {loading ? (
          <p>Loading medicines...</p>
        ) : medicines.length === 0 ? (
          <p>No medicines found. Add your first medicine above.</p>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Category</th>
                  <th>Manufacturer</th>
                  <th>Batch Number</th>
                  <th>Quantity</th>
                  <th>Price</th>
                  <th>Expiry Date</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {medicines.map((medicine) => (
                  <tr key={medicine.id}>
                    <td>{medicine.name}</td>
                    <td>{medicine.category}</td>
                    <td>{medicine.manufacturer}</td>
                    <td>{medicine.batch_number}</td>
                    <td>{medicine.quantity}</td>
                    <td>₹{medicine.price}</td>
                    <td>{medicine.expiry_date}</td>
                    <td>
                      {medicine.id && (
                        <button
                          type="button"
                          onClick={() => handleDelete(medicine.id!)}
                        >
                          Delete
                        </button>
                      )}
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

export default Inventory
