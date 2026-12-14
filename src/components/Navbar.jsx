
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="logo">✈ Airport Central</Link>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/arrivals">Arrivals</Link>
        <Link to="/departures">Departures</Link>
        <Link to="/admin">Admin</Link>
        <Link to="/airports">Airports</Link>
        <Link to="/airlines">Airlines</Link>
        <Link to="/aircraft">Aircraft</Link>
        <Link to="/gates">Gates</Link>
        <Link to="/flights">Flights</Link>
      </div>
    </nav>
  );
}

export default Navbar;
