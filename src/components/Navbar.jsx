import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={{ padding: 10, background: "#222222ff", color: "white" }}>
      <center>
        <h1>Bus Reservation System</h1>

      </center>
      <Link to="/" style={{ color: "white", marginRight: 10 }}>Home</Link>
      <Link to="/buses" style={{ color: "white", marginRight: 10 }}>Buses</Link>
      <Link to="/seats" style={{ color: "white", marginRight: 10 }}>Seats</Link>
      <Link to="/booking" style={{ color: "white" }}>MyBooking</Link>
    </nav>
  );
}
