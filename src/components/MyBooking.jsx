import { useLocation } from "react-router-dom";

export default function Booking() {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const busId = searchParams.get("busId");
  const seats = searchParams.get("seats");
  const seatList = seats ? seats.split(",") : [];

  const confirmBooking = () => {
    alert(`Booking Confirmed!\nBus: ${busId}\nSeats: ${seatList.join(", ")}`);
  };

  return (
    <div style={{ textAlign: "center", padding: "50px", fontFamily: "Arial, sans-serif" }}>
      <h1 style={{ fontSize: "3rem", marginBottom: "30px" }}>Booking Summary</h1>

      <p style={{ fontSize: "1.2rem" }}>
        <strong>Bus:</strong> {busId}
      </p>

      <p style={{ fontSize: "1.2rem", marginBottom: "30px" }}>
        <strong>Seats:</strong> {seatList.length > 0 ? seatList.join(", ") : "No seats selected"}
      </p>

      <button
        onClick={confirmBooking}
        style={{
          padding: "12px 30px",
          fontSize: "1rem",
          border: "none",
          background: "#222",
          color: "white",
          cursor: "pointer"
        }}
      >
        Confirm Booking
      </button>

      <h2 style={{ marginTop: "40px" }}>
        🎉 Thank you for booking with us!
      </h2>
      </div>
      
  );
}