
import { useEffect, useState, type FormEvent } from 'react'
import Header from '../components/Header'
import {
  getPrescriptions,
  addPrescription,
  type Prescription
} from '../services/prescriptionService'

function Prescriptions() {
  const [prescriptions, setPrescriptions] = useState<Prescription[]>([])
  const [showForm, setShowForm] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [form, setForm] = useState({
    patient_name: '',
    doctor_name: '',
    medicine_name: '',
    dosage: '',
    quantity: '',
    prescription_date: new Date().toISOString().split('T')[0],
    status: 'Pending' as Prescription['status']
  })

  // Load prescriptions
  const loadPrescriptions = async () => {
    try {
      setLoading(true)
      setError('')
      const data = await getPrescriptions()
      setPrescriptions(data)
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Failed to load prescriptions'
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadPrescriptions()
  }, [])

  // Handle form submission
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    try {
      setError('')

      await addPrescription({
        ...form,
        quantity: Number(form.quantity)
      })

      alert('Prescription added successfully!')

      setForm({
        patient_name: '',
        doctor_name: '',
        medicine_name: '',
        dosage: '',
        quantity: '',
        prescription_date: new Date().toISOString().split('T')[0],
        status: 'Pending'
      })

      setShowForm(false)
      await loadPrescriptions()

    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Failed to add prescription'
      )
    }
  }

  return (
    <>
      <Header
        title="Prescriptions"
        description="Manage customer prescriptions."
      />

      <div className="card">
        <h2>Prescription Management</h2>
        <p>View and manage prescription records.</p>

        <button
          type="button"
          className="primary-button"
          onClick={() => {
            setShowForm(!showForm)
            setError('')
          }}
        >
          {showForm ? 'Cancel' : '+ Add Prescription'}
        </button>

        {showForm && (
          <div>
            <h3>Create New Prescription</h3>

            <form onSubmit={handleSubmit}>
              <label>Patient Name</label>
              <input
                type="text"
                placeholder="Enter patient name"
                value={form.patient_name}
                onChange={e =>
                  setForm({ ...form, patient_name: e.target.value })
                }
                required
              />

              <label>Doctor Name</label>
              <input
                type="text"
                placeholder="Enter doctor name"
                value={form.doctor_name}
                onChange={e =>
                  setForm({ ...form, doctor_name: e.target.value })
                }
                required
              />

              <label>Medicine Name</label>
              <input
                type="text"
                placeholder="Enter prescribed medicine"
                value={form.medicine_name}
                onChange={e =>
                  setForm({ ...form, medicine_name: e.target.value })
                }
                required
              />

              <label>Dosage</label>
              <input
                type="text"
                placeholder="Enter dosage"
                value={form.dosage}
                onChange={e =>
                  setForm({ ...form, dosage: e.target.value })
                }
                required
              />

              <label>Quantity</label>
              <input
                type="number"
                min="1"
                placeholder="Enter quantity"
                value={form.quantity}
                onChange={e =>
                  setForm({ ...form, quantity: e.target.value })
                }
                required
              />

              <label>Prescription Date</label>
              <input
                type="date"
                value={form.prescription_date}
                onChange={e =>
                  setForm({ ...form, prescription_date: e.target.value })
                }
                required
              />

              <label>Status</label>
              <select
                value={form.status}
                onChange={e =>
                  setForm({
                    ...form,
                    status: e.target.value as Prescription['status']
                  })
                }
              >
                <option value="Pending">Pending</option>
                <option value="Approved">Approved</option>
                <option value="Completed">Completed</option>
              </select>

              <button type="submit" className="primary-button">
                + Save Prescription
              </button>
            </form>
          </div>
        )}

        {error && (
          <p style={{ color: 'red' }}>{error}</p>
        )}
      </div>

      <div className="card">
        <h2>Prescription History</h2>

        {loading ? (
          <p>Loading prescriptions...</p>
        ) : prescriptions.length === 0 ? (
          <p>No prescriptions found. Add your first prescription.</p>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table>
              <thead>
                <tr>
                  <th>Patient</th>
                  <th>Doctor</th>
                  <th>Medicine</th>
                  <th>Dosage</th>
                  <th>Quantity</th>
                  <th>Date</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {prescriptions.map(prescription => (
                  <tr key={prescription.id}>
                    <td>{prescription.patient_name}</td>
                    <td>{prescription.doctor_name}</td>
                    <td>{prescription.medicine_name}</td>
                    <td>{prescription.dosage}</td>
                    <td>{prescription.quantity}</td>
                    <td>{prescription.prescription_date}</td>
                    <td>{prescription.status}</td>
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

export default Prescriptions
