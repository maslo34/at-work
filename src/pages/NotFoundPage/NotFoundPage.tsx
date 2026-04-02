import { Link } from "react-router";

export const NotFoundPage = () => {
  return (
    <div
      style={{
        textAlign: "center",
        padding: "2rem",
        marginTop: "4rem",
      }}
    >
      <h1 style={{ fontSize: "6rem", margin: 0 }}>404</h1>
      <h2 style={{ color: "#666" }}>Page Not Found</h2>
      <p style={{ marginBottom: "2rem" }}>
        The page you're looking for doesn't exist or has been moved.
      </p>
      <Link to="/">
        <button
          style={{
            padding: "0.75rem 1.5rem",
            fontSize: "1rem",
            backgroundColor: "#007bff",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
          }}
        >
          ← Back to Users
        </button>
      </Link>
    </div>
  );
};
