import { useNavigate } from "react-router-dom";

function Landing() {
  const navigate = useNavigate();

  return (
    <div style={{ marginTop: "200px" }}>
      <h2>Welcome to PopX</h2>
      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>

      <button onClick={() => navigate("/signup")}>
        Create Account
      </button>

      <button onClick={() => navigate("/login")}>
        Already Registered? Login
      </button>
    </div>
  );
}

export default Landing;