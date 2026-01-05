import "./Auth.css";

export default function Login() {
  return (
    <div className="auth-bg">
      <div className="auth-card">
        <h2>Login to Your Account</h2>
        <input placeholder="Email" />
        <input type="password" placeholder="Password" />
        <button className="auth-btn">Login</button>
      </div>
    </div>
  );
}
