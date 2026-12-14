
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        ✈ Airport Central
      </Link>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/arrivals">Arrivals</Link>
        <Link to="/departures">Departures</Link>
        <Link to="/admin">Admin</Link>
      </div>
    </nav>
  );
}

export default Navbar;
