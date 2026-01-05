import "./Auth.css";


export default function Register() {
return (
<div className="auth-container">
<div className="auth-card">
<h2>Create Account</h2>
<input placeholder="Name" />
<input placeholder="Email" />
<input type="password" placeholder="Password" />
<input type="password" placeholder="Confirm Password" />
<button>Sign Up</button>
</div>
</div>
);
}