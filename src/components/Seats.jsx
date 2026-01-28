import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function Seats() {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const busId = searchParams.get("busId");

  const totalSeats = 60;

  // State to track currently selected seats
  const [selectedSeats, setSelectedSeats] = useState([]);

  // State to track all booked seats for this bus
  const [bookedSeats, setBookedSeats] = useState([]);

  // Load booked seats from localStorage on mount
  useEffect(() => {
    const savedSeats = JSON.parse(localStorage.getItem(`bus-${busId}-booked`) || "[]");
    setBookedSeats(savedSeats);
  }, [busId]);

  // Toggle seat selection
  const toggleSeat = (seatNumber) => {
    if (bookedSeats.includes(seatNumber)) return; // Can't select already booked seat

    if (selectedSeats.includes(seatNumber)) {
      setSelectedSeats(selectedSeats.filter((s) => s !== seatNumber));
    } else {
      setSelectedSeats([...selectedSeats, seatNumber]);
    }
  };

  // Book selected seats (Create)
  const bookSeats = () => {
    if (selectedSeats.length === 0) {
      alert("Please select at least one seat!");
      return;
    }

    const updatedBookedSeats = [...new Set([...bookedSeats, ...selectedSeats])];
    localStorage.setItem(`bus-${busId}-booked`, JSON.stringify(updatedBookedSeats));
    setBookedSeats(updatedBookedSeats);
    setSelectedSeats([]);
    alert(`Seats ${selectedSeats.join(", ")} booked successfully!`);
  };

  // Update booking (Update)
  const updateBooking = (oldSeats, newSeats) => {
    // Remove old seats and add new seats
    const filteredSeats = bookedSeats.filter((seat) => !oldSeats.includes(seat));
    const updatedSeats = [...filteredSeats, ...newSeats];
    localStorage.setItem(`bus-${busId}-booked`, JSON.stringify(updatedSeats));
    setBookedSeats(updatedSeats);
    setSelectedSeats([]);
    alert(`Booking updated to seats: ${newSeats.join(", ")}`);
  };

  // Cancel booking (Delete)
  const cancelBooking = () => {
    if (selectedSeats.length === 0) {
      alert("Select booked seats to cancel!");
      return;
    }
    const updatedSeats = bookedSeats.filter((seat) => !selectedSeats.includes(seat));
    localStorage.setItem(`bus-${busId}-booked`, JSON.stringify(updatedSeats));
    setBookedSeats(updatedSeats);
    setSelectedSeats([]);
    alert(`Seats ${selectedSeats.join(", ")} canceled successfully!`);
  };

  return (
    <div style={{ textAlign: "center", padding: "40px", fontFamily: "Arial, sans-serif" }}>
      <h1 style={{ fontSize: "2.5rem", marginBottom: "30px" }}>Select Seats for Bus {busId}</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(10, 50px)",
          gap: "10px",
          justifyContent: "center",
          marginBottom: "30px",
        }}
      >
        {Array.from({ length: totalSeats }, (_, i) => i + 1).map((seat) => {
          const isBooked = bookedSeats.includes(seat);
          const isSelected = selectedSeats.includes(seat);
          return (
            <div
              key={seat}
              onClick={() => toggleSeat(seat)}
              style={{
                padding: "12px",
                borderRadius: "5px",
                border: "1px solid #222",
                cursor: isBooked ? "not-allowed" : "pointer",
                background: isBooked ? "#f44336" : isSelected ? "#222" : "#fff",
                color: isBooked ? "#fff" : isSelected ? "#fff" : "#000",
                fontSize: "0.9rem",
                userSelect: "none",
              }}
            >
              {seat}
            </div>
          );
        })}
      </div>

      {/* CRUD Buttons */}
      <div style={{ display: "flex", justifyContent: "center", gap: "15px", flexWrap: "wrap" }}>
        <button
          onClick={bookSeats}
          style={{
            padding: "12px 25px",
            borderRadius: "5px",
            border: "none",
            background: "#222",
            color: "white",
            cursor: "pointer",
          }}
        >
          Book Selected Seats
        </button>

        <button
          onClick={cancelBooking}
          style={{
            padding: "12px 25px",
            borderRadius: "5px",
            border: "none",
            background: "#f44336",
            color: "white",
            cursor: "pointer",
          }}
        >
          Cancel Selected Seats
        </button>
      </div>

      <div style={{ marginTop: "30px", textAlign: "center" }}>
        <h3>Booked Seats:</h3>
        {bookedSeats.length > 0 ? bookedSeats.join(", ") : "No seats booked yet"}
      </div>
    </div>
  );
}
