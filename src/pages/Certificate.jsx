// import "./Certificate.css";

// export default function Certificate() {
//   return (
//     <div className="certificate-page">
//       <div className="certificate">
//         <h1>Certificate of Achievement</h1>
//         <p>This certifies that</p>
//         <h2>Thiru</h2>
//         <p>has successfully passed the skill assessment</p>
//         <p className="verify">Verification ID: CERT-2026-001</p>
//       </div>
//     </div>
//   );
// }

import "./Certificate.css";

export default function Certificate({ result }) {
  if (!result) return null;

  return (
    <div className="certificate-page">
      <div className="certificate">

        <h1 className="title">Certificate of Achievement</h1>

        <p className="subtitle">This is proudly presented to</p>

        <h2 className="name">{result.name}</h2>

        <p className="content">
          For successfully completing the
          <strong> {result.skill} </strong>
          Skill Assessment with a score of
          <strong> {result.score}%</strong>.
        </p>

        <p className="status">Status: PASSED</p>

        <div className="footer">
          <div>
            <p>Date</p>
            <strong>{new Date().toLocaleDateString()}</strong>
          </div>

          <div>
            <p>Verification ID</p>
            <strong>CERT-{Date.now()}</strong>
          </div>
        </div>

      </div>
    </div>
  );
}
