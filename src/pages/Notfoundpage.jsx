import { useNavigate } from "react-router-dom";

export default function Notfoundpage() {
  const navigate = useNavigate();

  return (
    <div className="d-flex flex-column align-items-center justify-content-center text-center" style={{ minHeight: "100vh" }}>
      <div>
        {/* SVG Illustration */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="150"
          height="150"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          className="text-primary mb-4"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.5"
            d="M9.75 9.75h.008v.008H9.75V9.75zm4.5 0h.008v.008h-.008V9.75zM12 17.25c2.485 0 4.5-2.015 4.5-4.5S14.485 8.25 12 8.25 7.5 10.265 7.5 12.75s2.015 4.5 4.5 4.5zm7.5-9.75v9.75a2.25 2.25 0 01-2.25 2.25H6.75a2.25 2.25 0 01-2.25-2.25V7.5A2.25 2.25 0 016.75 5.25h10.5A2.25 2.25 0 0119.5 7.5z"
          />
        </svg>

        <h1 className="display-1 fw-bold text-primary">404</h1>
        <h2 className="mb-3">Page Not Found</h2>
        <p className="lead text-muted mb-4">
          Oops! The page you are looking for doesn’t exist or has been moved.
        </p>
        <button
          onClick={() => navigate("/")}
          className="btn btn-primary btn-lg shadow btn-sm"
        >
          Go Back Home
        </button>
      </div>
    </div>
  );
}
