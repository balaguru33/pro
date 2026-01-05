
// import { useState } from "react";
// import "./Dashboard.css";

// export default function Dashboard() {
  
//   return (
//     <div className="dash">
//       <h2>Welcome, John!</h2>
//       <p>Choose a Skill Test</p>

//       <div className="card-grid">
//         <div className="skill-card blue">
//           <h3>React Development</h3>
//           <button>Start Test</button>
//         </div>

//         <div className="skill-card red">
//           <h3>Java Programming</h3>
//           <button>Start Test</button>
//         </div>

//         <div className="skill-card green">
//           <h3>Python Basics</h3>
//           <button>Start Test</button>
//         </div>
//       </div>
//     </div>
//   );
// }

// import { useState } from "react";
// import Quiz from "./Quiz.jsx";
// import Certificate from "./Certificate";

// import "./Dashboard.css";

// export default function Dashboard() {
//   const [showQuiz, setShowQuiz] = useState(false);
//   const [showCertificate, setShowCertificate] = useState(false);
//    const [selectedSkill, setSelectedSkill] = useState(null);

//   // 🔥 Quiz finish handler
 


 

  

//   // 👉 Quiz screen
//   if (selectedSkill) {
//     return (
//       <Quiz
//         skill={selectedSkill}
//         goBack={() => setSelectedSkill(null)}
//       />
//     );
//   }

//   const handleQuizFinish = (eligible, percentage) => {
//   setShowQuiz(false);

//   if (eligible) {
//     setShowCertificate(true);
//   } else {
//     alert("Not eligible for certificate (Minimum 75% required)");
//   }
// };

//   // 👉 Dashboard screen
//   return (
//     <div className="dashboard">

//       {/* QUIZ */}
//        {showQuiz && (
//         <Quiz
//           skill={selectedSkill}
//           goBack={() => setShowQuiz(false)}
//           onFinish={handleQuizFinish}
//         />
//       )}
//        {showCertificate && <Certificate />}

      
//        {!showQuiz && !showCertificate && (
//         <>
//           <h2>Skill Assessment Dashboard</h2>
//           <p>Minimum 75% required for certificate</p>
      

//       <div className="card-grid">
//         <div className="skill-card react">
//           <h3>React Development</h3>
//           <button onClick={() => setSelectedSkill("React")}>
//             Start Test
//           </button>
//         </div>

//         <div className="skill-card java">
//           <h3>Java Programming</h3>
//           <button onClick={() => setSelectedSkill("Java")}>
//             Start Test
//           </button>
//         </div>

//         <div className="skill-card python">
//           <h3>Python Basics</h3>
//           <button onClick={() => setSelectedSkill("Python")}>
//             Start Test
//           </button>
//         </div>
//       </div>
//       </>
//        )
//       }
//       </div>
//        );
//       }


import { useState } from "react";
import Quiz from "./Quiz";
import Certificate from "./Certificate";
import "./Dashboard.css";

export default function Dashboard() {
  const [showQuiz, setShowQuiz] = useState(false);
  const [showCertificate, setShowCertificate] = useState(false);
  const [selectedSkill, setSelectedSkill] = useState(null);
   const [result, setResult] = useState(null);

    console.log("Certificate result:", result);

  // const handleQuizFinish = (eligible) => {
  //   setShowQuiz(false);

  //   if (eligible) {
  //     setShowCertificate(true);
  //   } else {
  //     alert("You are not eligible for certificate. Minimum 75% required.");
  //   }
  // };

  const handleQuizFinish = (eligible, percentage) => {
  setShowQuiz(false);

  if (eligible) {
    setResult({
      name: "Thiru G",   // later from login
      skill: selectedSkill,
      score: Math.round(percentage)
    });
    setShowCertificate(true);
  } else {
    alert("Not eligible for certificate (75% required)");
  }
};

  return (
    <div className="dashboard">
      {!showQuiz && !showCertificate && (
        <>
          <h1>Skill Assessment Dashboard</h1>
          <p>Pass with 75% to get certificate</p>

          <div className="card-grid">
            <div className="skill-card">
              <h3>React</h3>
              <button
                onClick={() => {
                  setSelectedSkill("React");
                  setShowQuiz(true);
                }}
              >
                Start Test
              </button>
            </div>

            <div className="skill-card">
              <h3>Java</h3>
              <button
                onClick={() => {
                  setSelectedSkill("Java");
                  setShowQuiz(true);
                }}
              >
                Start Test
              </button>
            </div>

            <div className="skill-card">
              <h3>Python</h3>
              <button
                onClick={() => {
                  setSelectedSkill("Python");
                  setShowQuiz(true);
                }}
              >
                Start Test
              </button>
            </div>
          </div>
        </>
      )}

      {showQuiz && (
        <Quiz skill={selectedSkill} onFinish={handleQuizFinish} />
      )}

      {showCertificate && result && <Certificate result={result}/>}
    </div>
  );
}


