import { useNavigate } from "react-router-dom";

function Breadcrumb({ courseTitle, topicTitle }) {
  const navigate = useNavigate();

  return (
    <div
      style={{
        padding: "15px 30px",
        backgroundColor: "#ffffff",
        borderBottom: "1px solid #e5e7eb",
        fontSize: "14px",
        color: "#555"
      }}
    >
      <span
        onClick={() => navigate("/")}
        style={{ cursor: "pointer", color: "#2563eb" }}
      >
        Home
      </span>

      {" > "}

      <span
        onClick={() => navigate("/real-analysis")}
        style={{ cursor: "pointer", color: "#2563eb" }}
      >
        {courseTitle}
      </span>

      {" > "}

      <span style={{ fontWeight: "500" }}>
        {topicTitle}
      </span>
    </div>
  );
}

export default Breadcrumb;