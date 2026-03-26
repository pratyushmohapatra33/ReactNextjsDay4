import { useState } from "react";
import FeedbackForm from "./FeedbackForm";
import FeedbackList from "./FeedbackList";

function App() {
  const [feedbacks, setFeedbacks] = useState([]);

  function addFeedback(feedback) {
    setFeedbacks((prev) => [...prev, feedback]);
  }

  return (
    <div className="min-h-screen relative overflow-hidden" style={{ background: "radial-gradient(ellipse at top right, #4f46e5 0%, #1e1b4b 40%, #0f0a1e 70%, #000000 100%)" }}>

      {/* Decorative glowing orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-60 -right-60 w-[500px] h-[500px] rounded-full blur-3xl" style={{ background: "rgba(124,58,237,0.25)" }} />
        <div className="absolute top-1/3 -left-48 w-96 h-96 rounded-full blur-3xl" style={{ background: "rgba(99,102,241,0.20)" }} />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full blur-3xl" style={{ background: "rgba(168,85,247,0.15)" }} />
        {/* Grid pattern */}
        <div
          className="absolute inset-0"
          style={{
            opacity: 0.04,
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
      </div>

      <main className="relative z-10 max-w-2xl mx-auto px-4 py-16 pb-24">

        {/* Hero header */}
        <div className="text-center mb-12 animate-slide-up">
          <div className="inline-flex items-center gap-2 backdrop-blur-md border rounded-full px-4 py-1.5 text-sm mb-6 shadow-lg" style={{ background: "rgba(255,255,255,0.10)", borderColor: "rgba(255,255,255,0.20)", color: "rgba(255,255,255,0.70)" }}>
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Share your experience
          </div>
          <h1 className="text-5xl font-bold text-white mb-4 tracking-tight leading-tight" style={{ fontSize: "clamp(2.5rem, 6vw, 3.75rem)" }}>
            Employee{" "}
            <span style={{ background: "linear-gradient(to right, #a78bfa, #e879f9, #818cf8)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              Feedback
            </span>
          </h1>
          <p style={{ color: "rgba(255,255,255,0.50)" }} className="text-lg">Your voice matters. Help us build something better.</p>
        </div>

        <FeedbackForm onSubmit={addFeedback} />
        <FeedbackList feedbacks={feedbacks} />
      </main>
    </div>
  );
}

export default App;
