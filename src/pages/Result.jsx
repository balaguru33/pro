import "./Result.css";


export default function Result() {
return (
<div className="result">
<div className="result-card">
<h1>Congratulations 🎉</h1>
<p>You passed the test</p>
<h2>Score: 85%</h2>
<a href="/certificate" className="primary-btn">View Certificate</a>
</div>
</div>
);
}