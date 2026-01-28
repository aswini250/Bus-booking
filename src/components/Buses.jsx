import { useNavigate } from "react-router-dom";

export default function Buses() {
  const navigate = useNavigate();

  const buses = [
    { id: 1, name: "Express AC", from: "Chennai", to: "Bangalore", time: "10:00 AM", fare: 500 },
    { id: 2, name: "Super Deluxe", from: "Chennai", to: "Bangalore", time: "12:00 PM", fare: 650 },
    { id: 3, name: "Night Rider", from: "Chennai", to: "Bangalore", time: "09:00 PM", fare: 550 },
    { id: 4, name: "Morning Star", from: "Chennai", to: "Madurai", time: "06:30 AM", fare: 400 },
    { id: 5, name: "Royal Comfort", from: "Chennai", to: "Coimbatore", time: "02:00 PM", fare: 700 },
    { id: 6, name: "GreenLine", from: "Chennai", to: "Trichy", time: "11:00 AM", fare: 350 },
    { id: 7, name: "Silver Express", from: "Chennai", to: "Salem", time: "04:00 PM", fare: 450 },
    { id: 8, name: "Golden Travels", from: "Chennai", to: "Hyderabad", time: "08:00 PM", fare: 800 },
    { id: 9, name: "Metro Deluxe", from: "Chennai", to: "Pondicherry", time: "07:00 AM", fare: 300 },
    { id: 10, name: "FastTrack", from: "Chennai", to: "Bangalore", time: "05:00 AM", fare: 480 },
    { id: 11, name: "Comfort Sleeper", from: "Chennai", to: "Madurai", time: "10:00 PM", fare: 600 },
    { id: 12, name: "Sunrise Travels", from: "Chennai", to: "Trichy", time: "05:30 AM", fare: 370 },
    { id: 13, name: "Elite AC Coach", from: "Chennai", to: "Coimbatore", time: "01:00 PM", fare: 750 },
  ];

  return (
    <div style={{ padding: "40px", fontFamily: "Arial, sans-serif" }}>
      <h1 style={{ textAlign: "center", marginBottom: "30px" }}>
        Available Buses
      </h1>

      {/* GRID CONTAINER */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "20px",
        }}
      >
        {buses.map((bus) => (
          <div
            key={bus.id}
            style={{
              border: "1px solid #ccc",
              padding: "20px",
              borderRadius: "8px",
              textAlign: "center",
              boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
            }}
          >
            <h2 style={{ marginBottom: "10px" }}>{bus.name}</h2>

            <p style={{ margin: "6px 0" }}>
              {bus.from} → {bus.to}
            </p>
            <p style={{ margin: "6px 0" }}>
              Time: {bus.time}
            </p>
            <p style={{ margin: "6px 0", fontWeight: "bold" }}>
              Fare: ₹{bus.fare}
            </p>

            <button
              onClick={() => navigate(`/seats?busId=${bus.id}`)}
              style={{
                marginTop: "10px",
                padding: "10px 20px",
                borderRadius: "5px",
                background: "#222",
                color: "white",
                border: "none",
                cursor: "pointer",
              }}
            >
              Book Now
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
