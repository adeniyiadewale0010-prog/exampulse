
import React from "react";
import { createRoot } from "react-dom/client";
import "./style.css";

function App() {
  return (
    <div className="app">
      <header className="navbar">
        <h2>Exam<span>Pulse</span></h2>
        <button>Sign In</button>
      </header>

      <main className="hero">
        <div className="tag">WEST AFRICA'S EXAMINATION PLATFORM</div>
        <h1>Your Success Starts <span>Here.</span></h1>
        <p>
          Prepare smarter for WAEC, NECO, JAMB and WASSCE.
          Practice, improve and achieve your academic goals.
        </p>

        <div className="actions">
          <button className="primary">Start Practising</button>
          <button className="secondary">Explore Exams</button>
        </div>

        <div className="exam-grid">
          <div className="exam-card">
            <h3>JAMB / UTME</h3>
            <p>Prepare for university admission.</p>
          </div>
          <div className="exam-card">
            <h3>WAEC / WASSCE</h3>
            <p>Get ready for your secondary school exams.</p>
          </div>
          <div className="exam-card">
            <h3>NECO</h3>
            <p>Practise and improve your scores.</p>
          </div>
        </div>
      </main>

      <footer>
        © 2026 ExamPulse. Empowering West African students.
      </footer>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
