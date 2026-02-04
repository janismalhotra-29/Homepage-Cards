function DashBoard() {
  return (
    <div style={{ padding: 40 }}>
      <h1>Admin Dashboard</h1>

      <div className="stats-grid">
        <div className="stat-card blue">Users: 10</div>
        <div className="stat-card purple">Products: 20</div>
        <div className="stat-card green">Orders: 100</div>
        <div className="stat-card pink">Revenue: ₹32400</div>
      </div>
    </div>
  );
}

export default DashBoard;
