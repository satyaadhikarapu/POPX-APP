import { useNavigate } from "react-router-dom";

function Signup() {
  const navigate = useNavigate();

  return (
    <div>
      <h2>Create Account</h2>

      <input placeholder="Full Name" />
      <input placeholder="Phone number" />
      <input placeholder="Email" />
      <input placeholder="Password" />

      <button onClick={() => navigate("/profile")}>
        Create Account
      </button>
    </div>
  );
}

export default Signup;