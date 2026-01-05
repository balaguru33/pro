import { useNavigate } from "react-router-dom";
import "./Home.css";

export default function Home() {
  const navigate = useNavigate();
  return (
   <div className="home">
      <h1>Online Skill Assessment & Certification Platform</h1>
      <p>Test your skills and earn verified certificates</p>

      <button
        className="get-started"
        onClick={() => navigate("/dashboard")}
      >
        Get Started
      </button>
    </div>
  );
}
