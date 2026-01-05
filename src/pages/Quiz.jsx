// import { useState } from "react";
// import "./Quiz.css";

// function Quiz({ skill, goBack, onFinish }) {

//    const [started, setStarted] = useState(false);
//   const [index, setIndex] = useState(0);
//   const [score, setScore] = useState(0);
//   const quizData = {
  //   React: [
  //     {
  //       question: "What is React?",
  //       options: ["Library", "Framework", "Language", "Database"],
  //       answer: "Library",
  //     },
  //     {
  //       question: "Which hook is used for state?",
  //       options: ["useEffect", "useState", "useRef", "useMemo"],
  //       answer: "useState",
  //     },
  //     {
  //     question: "What does useCallback primarily optimize?",
  //     options: [
  //       "Component rendering",
  //       "Function reference memoization",
  //       "State updates",
  //       "DOM manipulation",
  //     ],
  //     answer: "Function reference memoization",
  //   },
  //   {
  //     question: "Which hook replaces componentDidMount?",
  //     options: ["useEffect", "useState", "useRef", "useMemo"],
  //     answer: "useEffect",
  //   },
  //   {
  //     question: "What causes unnecessary re-renders in React?",
  //     options: [
  //       "Stable props",
  //       "Inline function props",
  //       "Memoization",
  //       "Keys in lists",
  //     ],
  //     answer: "Inline function props",
  //   },
  //   {
  //     question: "What is React Fiber?",
  //     options: [
  //       "A state manager",
  //       "A reconciliation algorithm",
  //       "A CSS framework",
  //       "A routing library",
  //     ],
  //     answer: "A reconciliation algorithm",
  //   },
  //   {
  //     question: "Which hook is used to persist values without re-render?",
  //     options: ["useState", "useEffect", "useRef", "useMemo"],
  //     answer: "useRef",
  //   },
  //   {
  //     question: "What does key prop help React identify?",
  //     options: [
  //       "Component state",
  //       "Unique list elements",
  //       "DOM nodes",
  //       "Hooks order",
  //     ],
  //     answer: "Unique list elements",
  //   },
  //   {
  //     question: "What is controlled component?",
  //     options: [
  //       "DOM handles input",
  //       "State controls input value",
  //       "CSS controls input",
  //       "Browser controls input",
  //     ],
  //     answer: "State controls input value",
  //   },
  //   {
  //     question: "Which hook improves expensive calculations?",
  //     options: ["useMemo", "useEffect", "useRef", "useReducer"],
  //     answer: "useMemo",
  //   },
  //   {
  //     question: "What is lifting state up?",
  //     options: [
  //       "Moving state to parent",
  //       "Deleting state",
  //       "Using Redux",
  //       "Using refs",
  //     ],
  //     answer: "Moving state to parent",
  //   },
  //   {
  //     question: "What does React.memo do?",
  //     options: [
  //       "Stores state",
  //       "Prevents unnecessary re-renders",
  //       "Handles routing",
  //       "Fetches data",
  //     ],
  //     answer: "Prevents unnecessary re-renders",
  //   },
  // ],


  //   Java: [
  //     {
  //       question: "Java is?",
  //       options: ["Dependent", "Independent", "Script", "OS"],
  //       answer: "Independent",
  //     },
  //     {
  //     question: "What is JVM?",
  //     options: [
  //       "Java Virtual Machine",
  //       "Java Variable Method",
  //       "Java Verified Mode",
  //       "Java Visual Model",
  //     ],
  //     answer: "Java Virtual Machine",
  //   },
  //   {
  //     question: "Which supports multiple inheritance?",
  //     options: ["Class", "Interface", "Object", "Package"],
  //     answer: "Interface",
  //   },
  //   {
  //     question: "What is method overloading?",
  //     options: [
  //       "Same method name, different parameters",
  //       "Same method name, same parameters",
  //       "Different class methods",
  //       "Runtime polymorphism",
  //     ],
  //     answer: "Same method name, different parameters",
  //   },
  //   {
  //     question: "Which keyword prevents inheritance?",
  //     options: ["static", "final", "private", "abstract"],
  //     answer: "final",
  //   },
  //   {
  //     question: "What is garbage collection?",
  //     options: [
  //       "Manual memory cleanup",
  //       "Automatic memory management",
  //       "Object creation",
  //       "Thread handling",
  //     ],
  //     answer: "Automatic memory management",
  //   },
  //   {
  //     question: "Which collection allows duplicates?",
  //     options: ["Set", "Map", "List", "TreeSet"],
  //     answer: "List",
  //   },
  //   {
  //     question: "What is encapsulation?",
  //     options: [
  //       "Binding data and methods",
  //       "Multiple inheritance",
  //       "Code reuse",
  //       "Method overriding",
  //     ],
  //     answer: "Binding data and methods",
  //   },
  //   {
  //     question: "Which exception is unchecked?",
  //     options: [
  //       "IOException",
  //       "SQLException",
  //       "NullPointerException",
  //       "FileNotFoundException",
  //     ],
  //     answer: "NullPointerException",
  //   },
  //   {
  //     question: "What does synchronized keyword do?",
  //     options: [
  //       "Improves speed",
  //       "Ensures thread safety",
  //       "Creates thread",
  //       "Stops execution",
  //     ],
  //     answer: "Ensures thread safety",
  //   },
  //   {
  //     question: "What is JDK?",
  //     options: [
  //       "Java Debug Kit",
  //       "Java Development Kit",
  //       "Java Deployment Key",
  //       "Java Design Kit",
  //     ],
  //     answer: "Java Development Kit",
  //   },
  //   ],

  //   Python: [
  //     {
  //       question: "Python is a?",
  //       options: ["Low-level", "High-level", "Assembly", "Machine"],
  //       answer: "High-level",
  //     },

  //     {
  //     question: "What is GIL in Python?",
  //     options: [
  //       "Global Interpreter Lock",
  //       "Graph Interface Layer",
  //       "General Input Library",
  //       "Global Import Loader",
  //     ],
  //     answer: "Global Interpreter Lock",
  //   },
  //   {
  //     question: "Which keyword creates a generator?",
  //     options: ["return", "yield", "lambda", "async"],
  //     answer: "yield",
  //   },
  //   {
  //     question: "What is Python’s default mutable datatype?",
  //     options: ["Tuple", "String", "List", "Integer"],
  //     answer: "List",
  //   },
  //   {
  //     question: "Which method is called during object creation?",
  //     options: ["__str__", "__init__", "__new__", "__del__"],
  //     answer: "__init__",
  //   },
  //   {
  //     question: "What does *args represent?",
  //     options: [
  //       "Keyword arguments",
  //       "Multiple arguments as tuple",
  //       "Single argument",
  //       "List of arguments",
  //     ],
  //     answer: "Multiple arguments as tuple",
  //   },
  //   {
  //     question: "Which library is used for numerical computing?",
  //     options: ["Flask", "NumPy", "Django", "Requests"],
  //     answer: "NumPy",
  //   },
  //   {
  //     question: "What is Python decorator?",
  //     options: [
  //       "Function modifier",
  //       "Loop structure",
  //       "Class object",
  //       "Variable",
  //     ],
  //     answer: "Function modifier",
  //   },
  //   {
  //     question: "Which function returns memory location?",
  //     options: ["type()", "id()", "len()", "dir()"],
  //     answer: "id()",
  //   },
  //   {
  //     question: "What is shallow copy?",
  //     options: [
  //       "Copies references",
  //       "Copies values deeply",
  //       "Deletes object",
  //       "Creates new memory",
  //     ],
  //     answer: "Copies references",
  //   },
  //   {
  //     question: "Which keyword handles exceptions?",
  //     options: ["catch", "error", "except", "throw"],
  //     answer: "except",
  //   },
  //   ],
//   };

 

  

//   const questions = quizData[skill];

//  const answer = (opt) => {
  
//   if (quizEnded) return;

//   if (opt === questions[index].answer) {
//     setScore((prev) => prev + 1);
//   }

//   if (index === questions.length - 1) {
//     setQuizEnded(true); // mark quiz finished
//   } else {
//     setIndex((prev) => prev + 1);
//   }
// };


//   if (!started) {
//     return (
//       <div className="quiz-container">
//         <h2>{skill} Skill Test</h2>
//         <p>{questions.length} Questions</p>
//         <button onClick={() => setStarted(true)}>Start Quiz</button>
//         <button onClick={goBack}>Back</button>
//       </div>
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

// useEffect(() => {
//   if (quizEnded) {
//     const percentage = ((score) / questions.length) * 100;
//     const eligible = percentage >= 75;

//     onFinish(eligible, percentage);
//   }
// }, [quizEnded]);


  
//   return (
//     <div className="quiz-container">
//       <h3>{questions[index].question}</h3>
//       {questions[index].options.map((o, i) => (
//         <button key={i} onClick={() => answer(o)}>
//           {o}
//         </button>
//       ))}
//     </div>
//   );
// }

// export default Quiz;

import { useState, useEffect } from "react";
import "./Quiz.css";

const quizData = {
   React: [
      {
        question: "What is React?",
        options: ["Library", "Framework", "Language", "Database"],
        answer: "Library",
      },
      {
        question: "Which hook is used for state?",
        options: ["useEffect", "useState", "useRef", "useMemo"],
        answer: "useState",
      },
      {
      question: "What does useCallback primarily optimize?",
      options: [
        "Component rendering",
        "Function reference memoization",
        "State updates",
        "DOM manipulation",
      ],
      answer: "Function reference memoization",
    },
    {
      question: "Which hook replaces componentDidMount?",
      options: ["useEffect", "useState", "useRef", "useMemo"],
      answer: "useEffect",
    },
    {
      question: "What causes unnecessary re-renders in React?",
      options: [
        "Stable props",
        "Inline function props",
        "Memoization",
        "Keys in lists",
      ],
      answer: "Inline function props",
    },
    {
      question: "What is React Fiber?",
      options: [
        "A state manager",
        "A reconciliation algorithm",
        "A CSS framework",
        "A routing library",
      ],
      answer: "A reconciliation algorithm",
    },
    {
      question: "Which hook is used to persist values without re-render?",
      options: ["useState", "useEffect", "useRef", "useMemo"],
      answer: "useRef",
    },
    {
      question: "What does key prop help React identify?",
      options: [
        "Component state",
        "Unique list elements",
        "DOM nodes",
        "Hooks order",
      ],
      answer: "Unique list elements",
    },
    {
      question: "What is controlled component?",
      options: [
        "DOM handles input",
        "State controls input value",
        "CSS controls input",
        "Browser controls input",
      ],
      answer: "State controls input value",
    },
    {
      question: "Which hook improves expensive calculations?",
      options: ["useMemo", "useEffect", "useRef", "useReducer"],
      answer: "useMemo",
    },
    {
      question: "What is lifting state up?",
      options: [
        "Moving state to parent",
        "Deleting state",
        "Using Redux",
        "Using refs",
      ],
      answer: "Moving state to parent",
    },
    {
      question: "What does React.memo do?",
      options: [
        "Stores state",
        "Prevents unnecessary re-renders",
        "Handles routing",
        "Fetches data",
      ],
      answer: "Prevents unnecessary re-renders",
    },
  ],


    Java: [
      {
        question: "Java is?",
        options: ["Dependent", "Independent", "Script", "OS"],
        answer: "Independent",
      },
      {
      question: "What is JVM?",
      options: [
        "Java Virtual Machine",
        "Java Variable Method",
        "Java Verified Mode",
        "Java Visual Model",
      ],
      answer: "Java Virtual Machine",
    },
    {
      question: "Which supports multiple inheritance?",
      options: ["Class", "Interface", "Object", "Package"],
      answer: "Interface",
    },
    {
      question: "What is method overloading?",
      options: [
        "Same method name, different parameters",
        "Same method name, same parameters",
        "Different class methods",
        "Runtime polymorphism",
      ],
      answer: "Same method name, different parameters",
    },
    {
      question: "Which keyword prevents inheritance?",
      options: ["static", "final", "private", "abstract"],
      answer: "final",
    },
    {
      question: "What is garbage collection?",
      options: [
        "Manual memory cleanup",
        "Automatic memory management",
        "Object creation",
        "Thread handling",
      ],
      answer: "Automatic memory management",
    },
    {
      question: "Which collection allows duplicates?",
      options: ["Set", "Map", "List", "TreeSet"],
      answer: "List",
    },
    {
      question: "What is encapsulation?",
      options: [
        "Binding data and methods",
        "Multiple inheritance",
        "Code reuse",
        "Method overriding",
      ],
      answer: "Binding data and methods",
    },
    {
      question: "Which exception is unchecked?",
      options: [
        "IOException",
        "SQLException",
        "NullPointerException",
        "FileNotFoundException",
      ],
      answer: "NullPointerException",
    },
    {
      question: "What does synchronized keyword do?",
      options: [
        "Improves speed",
        "Ensures thread safety",
        "Creates thread",
        "Stops execution",
      ],
      answer: "Ensures thread safety",
    },
    {
      question: "What is JDK?",
      options: [
        "Java Debug Kit",
        "Java Development Kit",
        "Java Deployment Key",
        "Java Design Kit",
      ],
      answer: "Java Development Kit",
    },
    ],

    Python: [
      {
        question: "Python is a?",
        options: ["Low-level", "High-level", "Assembly", "Machine"],
        answer: "High-level",
      },

      {
      question: "What is GIL in Python?",
      options: [
        "Global Interpreter Lock",
        "Graph Interface Layer",
        "General Input Library",
        "Global Import Loader",
      ],
      answer: "Global Interpreter Lock",
    },
    {
      question: "Which keyword creates a generator?",
      options: ["return", "yield", "lambda", "async"],
      answer: "yield",
    },
    {
      question: "What is Python’s default mutable datatype?",
      options: ["Tuple", "String", "List", "Integer"],
      answer: "List",
    },
    {
      question: "Which method is called during object creation?",
      options: ["__str__", "__init__", "__new__", "__del__"],
      answer: "__init__",
    },
    {
      question: "What does *args represent?",
      options: [
        "Keyword arguments",
        "Multiple arguments as tuple",
        "Single argument",
        "List of arguments",
      ],
      answer: "Multiple arguments as tuple",
    },
    {
      question: "Which library is used for numerical computing?",
      options: ["Flask", "NumPy", "Django", "Requests"],
      answer: "NumPy",
    },
    {
      question: "What is Python decorator?",
      options: [
        "Function modifier",
        "Loop structure",
        "Class object",
        "Variable",
      ],
      answer: "Function modifier",
    },
    {
      question: "Which function returns memory location?",
      options: ["type()", "id()", "len()", "dir()"],
      answer: "id()",
    },
    {
      question: "What is shallow copy?",
      options: [
        "Copies references",
        "Copies values deeply",
        "Deletes object",
        "Creates new memory",
      ],
      answer: "Copies references",
    },
    {
      question: "Which keyword handles exceptions?",
      options: ["catch", "error", "except", "throw"],
      answer: "except",
    },
    ],
};

export default function Quiz({ skill, onFinish }) {
  const questions = quizData[skill];
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [quizEnded, setQuizEnded] = useState(false);

  const handleAnswer = (option) => {
    if (quizEnded) return;

    if (option === questions[index].answer) {
      setScore((prev) => prev + 1);
    }

    if (index === questions.length - 1) {
      setQuizEnded(true);
    } else {
      setIndex((prev) => prev + 1);
    }
  };

  useEffect(() => {
    if (quizEnded) {
      const percentage = (score / questions.length) * 100;
      const eligible = percentage >= 75;
      onFinish(eligible, percentage);
    }
  }, [quizEnded]);

  return (
    <div className="quiz-container">
      <h2>{skill} Quiz</h2>
      <p>
        Question {index + 1} of {questions.length}
      </p>

      <h3>{questions[index].question}</h3>

      <div className="options">
        {questions[index].options.map((opt, i) => (
          <button
            key={i}
            onClick={() => handleAnswer(opt)}
            disabled={quizEnded}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
}
