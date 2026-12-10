
import Header from '../components/Header'

function Inventory() {
  return (
    <>
      <Header
        title="Medicine Inventory"
        description="Manage and monitor your medicine stock."
      />

      <div className="card">
        <h2>Inventory Management</h2>
        <p>View, add, update and manage available medicines.</p>
        <button className="primary-button">+ Add Medicine</button>
      </div>
    </>
  )
}

export default Inventory
