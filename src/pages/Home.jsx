import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#f4f6f8",
        padding: "60px"
      }}
    >
      <h1 style={{ marginBottom: "40px" }}>
        300 Level Mathematics Dashboard
      </h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "20px"
        }}
      >
        <div
          onClick={() => navigate("/real-analysis")}
          style={{
            padding: "30px",
            backgroundColor: "white",
            borderRadius: "8px",
            boxShadow: "0 4px 10px rgba(0,0,0,0.05)",
            cursor: "pointer"
          }}
        >
          <h2>Real Analysis I</h2>
          <p>
            Suprema, completeness, sequences, limits,
            continuity and more.
          </p>
        </div>

        <div
          style={{
            padding: "30px",
            backgroundColor: "white",
            borderRadius: "8px",
            boxShadow: "0 4px 10px rgba(0,0,0,0.05)",
            opacity: 0.5
          }}
        >
          <h2>Abstract Algebra</h2>
          <p>Coming Soon</p>
        </div>

        <div
          style={{
            padding: "30px",
            backgroundColor: "white",
            borderRadius: "8px",
            boxShadow: "0 4px 10px rgba(0,0,0,0.05)",
            opacity: 0.5
          }}
        >
          <h2>Complex Analysis</h2>
          <p>Coming Soon</p>
        </div>
      </div>
    </div>
  );
}

export default Home;