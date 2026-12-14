
import { Link } from "react-router-dom";

function Admin() {
  return (
    <div>
      <h1 className="page-title">Admin Dashboard</h1>

      <p className="page-description">
        Manage airport information.
      </p>

      <div className="dashboard-cards">
        <div className="dashboard-card">
          <h3>Airports</h3>
          <Link to="/airports">Manage Airports</Link>
        </div>

        <div className="dashboard-card">
          <h3>Airlines</h3>
          <Link to="/airlines">Manage Airlines</Link>
        </div>

        <div className="dashboard-card">
          <h3>Aircraft</h3>
          <Link to="/aircraft">Manage Aircraft</Link>
        </div>

        <div className="dashboard-card">
          <h3>Gates</h3>
          <Link to="/gates">Manage Gates</Link>
        </div>
      </div>

      <p>Flights can be managed through the flight management section.</p>
    </div>
  );
}

export default Admin;
