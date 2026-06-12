import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>🚌 Bus Ticket Booking</h2>

      <div className="nav-links">
        <Link to="/">Reservation</Link>

        <Link to="/dashboard">Dashboard</Link>
      </div>
    </nav>
  );
}

export default Navbar;