import { ShoppingCart, Mail, Lock } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const handleLogin = () => {
    // later you can add validation here
    navigate("/dashboard");
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="icon-circle">
          <ShoppingCart size={30} color="#00a63e" />
        </div>

        <h2>Farmhouse Admin</h2>
        <p className="subtitle">Sign in to manage your store</p>

        <div className="form-group">
          <label>Email / Username</label>
          <div className="input-box">
            <Mail size={18} />
            <input type="text" placeholder="admin@farmhouse.com" />
          </div>
        </div>

        <div className="form-group">
          <label>Password</label>
          <div className="input-box">
            <Lock size={18} />
            <input type="password" placeholder="••••••••" />
          </div>
        </div>

        <div className="forgot-password">
          Forgot Password?
        </div>

        <button className="login-btn" onClick={handleLogin}>
          Sign In
        </button>

        <p className="footer-text">
          Admin access only
        </p>
      </div>
    </div>
  );
}