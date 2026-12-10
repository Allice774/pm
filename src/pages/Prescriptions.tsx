
import Header from '../components/Header'

function Prescriptions() {
  return (
    <>
      <Header
        title="Prescriptions"
        description="Manage customer prescriptions."
      />

      <div className="card">
        <h2>Prescription Management</h2>
        <p>View and manage prescription records.</p>
        <button className="primary-button">+ Add Prescription</button>
      </div>
    </>
  )
}

export default Prescriptions
