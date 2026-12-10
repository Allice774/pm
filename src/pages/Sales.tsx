
import Header from '../components/Header'

function Sales() {
  return (
    <>
      <Header
        title="Sales Management"
        description="Track pharmacy sales and transactions."
      />

      <div className="card">
        <h2>Sales Overview</h2>
        <p>Manage customer purchases and generate bills.</p>
        <button className="primary-button">+ New Sale</button>
      </div>
    </>
  )
}

export default Sales
