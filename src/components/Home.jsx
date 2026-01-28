import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  const handleSearch = () => {
    navigate("/buses");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundImage:
          "url('https://images.unsplash.com/photo-1544620347-c4fd4a3d5957')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        display: "grid",
        placeItems: "center",
        padding: "20px",
      }}
    >
      <div
        style={{
          background: "rgba(255, 255, 255, 0.9)", // slight white transparent background
          borderRadius: "12px",
          padding: "30px",
          width: "400px",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "15px",
          boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
        }}
      >
        <h1 style={{ gridColumn: "span 2", textAlign: "center" }}>
          Travel Form
        </h1>

        <input type="text" placeholder="Name" />
        <input type="number" placeholder="Age" />

        <select>
          <option value="">Select Gender</option>
          <option value="male">Male</option>
          <option value="female">Female</option>
          <option value="other">Other</option>
        </select>

        <input type="date" />

        <input type="text" placeholder="From" />
        <input type="text" placeholder="To" />

        <button
          onClick={handleSearch}
          style={{
            gridColumn: "span 2",
            padding: "10px",
            background: "#222",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Search
        </button>
      </div>
    </div>
  );
}

export default Home;
