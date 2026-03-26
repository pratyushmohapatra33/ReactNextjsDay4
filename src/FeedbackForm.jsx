import { useState } from "react";

export default function FeedbackForm({ onSubmit }) {
  const [pending, setPending] = useState(false);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(null);
  const [showPopup, setShowPopup] = useState(false);
  const [name, setName] = useState("");
  const [employeeId, setEmployeeId] = useState("");
  const [message, setMessage] = useState("");

  const charPercent = Math.min((message.length / 30) * 100, 100);

  function validate() {
    const newErrors = {};
    if (!name.trim()) newErrors.name = "Name is required.";
    if (!employeeId.trim()) newErrors.employeeId = "Employee ID is required.";
    if (message.length < 30)
      newErrors.message = "Feedback message must be at least 30 characters long.";
    return newErrors;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    setPending(true);
    setTimeout(() => {
      const feedback = {
        name: name.trim(),
        employeeId: employeeId.trim(),
        message: message.trim(),
        submittedAt: new Date().toISOString(),
      };
      setSubmitted(feedback);
      setShowPopup(true);
      setName("");
      setEmployeeId("");
      setMessage("");
      setErrors({});
      setPending(false);
      onSubmit(feedback);
    }, 400);
  }

  return (
    <>
      {/* Glass card */}
      <div className="animate-slide-up rounded-3xl backdrop-blur-2xl border shadow-[0_32px_64px_rgba(0,0,0,0.4)] overflow-hidden mb-8" style={{ background: "rgba(255,255,255,0.08)", borderColor: "rgba(255,255,255,0.15)" }}>

        {/* Card top accent bar */}
        <div className="h-1 w-full" style={{ background: "linear-gradient(to right, #7c3aed, #c026d3, #4f46e5)" }} />

        <div className="p-8">
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-1">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center shadow-lg" style={{ background: "linear-gradient(135deg, #7c3aed, #4f46e5)", boxShadow: "0 4px 15px rgba(124,58,237,0.30)" }}>
                <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 0 1 .865-.501 48.172 48.172 0 0 0 3.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0 0 12 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018Z" />
                </svg>
              </div>
              <h2 className="text-xl font-bold text-white">Submit Feedback</h2>
            </div>
            <p className="text-sm ml-12" style={{ color: "rgba(255,255,255,0.40)" }}>Fill in the form below to share your thoughts</p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-6">

            {/* Name field */}
            <div className="flex flex-col gap-2">
              <label htmlFor="name" className="text-sm font-semibold tracking-wide uppercase" style={{ color: "rgba(255,255,255,0.80)" }}>
                Full Name
              </label>
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: "rgba(255,255,255,0.30)" }}>
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
                  </svg>
                </div>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Enter your full name"
                  value={name}
                  onChange={(e) => { setName(e.target.value); if (errors.name) setErrors({ ...errors, name: undefined }); }}
                  style={{
                    background: "rgba(255,255,255,0.08)",
                    border: `1px solid ${errors.name ? "rgba(248,113,113,0.70)" : "rgba(255,255,255,0.12)"}`,
                    boxShadow: errors.name ? "0 0 0 2px rgba(248,113,113,0.20)" : undefined,
                    color: "white",
                  }}
                  className="w-full pl-11 pr-4 py-3.5 rounded-xl outline-none transition-all duration-200"
                  onFocus={(e) => { e.target.style.background = "rgba(255,255,255,0.12)"; e.target.style.borderColor = "rgba(167,139,250,0.70)"; e.target.style.boxShadow = "0 0 0 2px rgba(167,139,250,0.20)"; }}
                  onBlur={(e) => { e.target.style.background = "rgba(255,255,255,0.08)"; e.target.style.borderColor = errors.name ? "rgba(248,113,113,0.70)" : "rgba(255,255,255,0.12)"; e.target.style.boxShadow = errors.name ? "0 0 0 2px rgba(248,113,113,0.20)" : "none"; }}
                />
              </div>
              {errors.name && (
                <p className="flex items-center gap-1.5 text-red-400 text-sm">
                  <svg className="w-3.5 h-3.5 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0Zm-8-5a.75.75 0 0 1 .75.75v4.5a.75.75 0 0 1-1.5 0v-4.5A.75.75 0 0 1 10 5Zm0 10a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z" clipRule="evenodd" />
                  </svg>
                  {errors.name}
                </p>
              )}
            </div>

            {/* Employee ID field */}
            <div className="flex flex-col gap-2">
              <label htmlFor="employeeId" className="text-sm font-semibold tracking-wide uppercase" style={{ color: "rgba(255,255,255,0.80)" }}>
                Employee ID
              </label>
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: "rgba(255,255,255,0.30)" }}>
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 9h3.75M15 12h3.75M15 15h3.75M4.5 19.5h15a2.25 2.25 0 0 0 2.25-2.25V6.75A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25v10.5A2.25 2.25 0 0 0 4.5 19.5Zm6-10.125a1.875 1.875 0 1 1-3.75 0 1.875 1.875 0 0 1 3.75 0Zm1.294 6.336a6.721 6.721 0 0 1-3.17.789 6.721 6.721 0 0 1-3.168-.789 3.376 3.376 0 0 1 6.338 0Z" />
                  </svg>
                </div>
                <input
                  id="employeeId"
                  name="employeeId"
                  type="text"
                  placeholder="e.g. EMP-0042"
                  value={employeeId}
                  onChange={(e) => { setEmployeeId(e.target.value); if (errors.employeeId) setErrors({ ...errors, employeeId: undefined }); }}
                  style={{
                    background: "rgba(255,255,255,0.08)",
                    border: `1px solid ${errors.employeeId ? "rgba(248,113,113,0.70)" : "rgba(255,255,255,0.12)"}`,
                    boxShadow: errors.employeeId ? "0 0 0 2px rgba(248,113,113,0.20)" : undefined,
                    color: "white",
                  }}
                  className="w-full pl-11 pr-4 py-3.5 rounded-xl outline-none transition-all duration-200"
                  onFocus={(e) => { e.target.style.background = "rgba(255,255,255,0.12)"; e.target.style.borderColor = "rgba(167,139,250,0.70)"; e.target.style.boxShadow = "0 0 0 2px rgba(167,139,250,0.20)"; }}
                  onBlur={(e) => { e.target.style.background = "rgba(255,255,255,0.08)"; e.target.style.borderColor = errors.employeeId ? "rgba(248,113,113,0.70)" : "rgba(255,255,255,0.12)"; e.target.style.boxShadow = errors.employeeId ? "0 0 0 2px rgba(248,113,113,0.20)" : "none"; }}
                />
              </div>
              {errors.employeeId && (
                <p className="flex items-center gap-1.5 text-red-400 text-sm">
                  <svg className="w-3.5 h-3.5 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0Zm-8-5a.75.75 0 0 1 .75.75v4.5a.75.75 0 0 1-1.5 0v-4.5A.75.75 0 0 1 10 5Zm0 10a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z" clipRule="evenodd" />
                  </svg>
                  {errors.employeeId}
                </p>
              )}
            </div>

            {/* Message field */}
            <div className="flex flex-col gap-2">
              <label htmlFor="message" className="text-sm font-semibold tracking-wide uppercase" style={{ color: "rgba(255,255,255,0.80)" }}>
                Feedback Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                placeholder="Share your thoughts, suggestions, or experiences… (min 30 characters)"
                value={message}
                onChange={(e) => { setMessage(e.target.value); if (errors.message) setErrors({ ...errors, message: undefined }); }}
                style={{
                  background: "rgba(255,255,255,0.08)",
                  border: `1px solid ${errors.message ? "rgba(248,113,113,0.70)" : "rgba(255,255,255,0.12)"}`,
                  boxShadow: errors.message ? "0 0 0 2px rgba(248,113,113,0.20)" : undefined,
                  color: "white",
                  resize: "none",
                }}
                className="w-full px-4 py-3.5 rounded-xl outline-none transition-all duration-200"
                onFocus={(e) => { e.target.style.background = "rgba(255,255,255,0.12)"; e.target.style.borderColor = "rgba(167,139,250,0.70)"; e.target.style.boxShadow = "0 0 0 2px rgba(167,139,250,0.20)"; }}
                onBlur={(e) => { e.target.style.background = "rgba(255,255,255,0.08)"; e.target.style.borderColor = errors.message ? "rgba(248,113,113,0.70)" : "rgba(255,255,255,0.12)"; e.target.style.boxShadow = errors.message ? "0 0 0 2px rgba(248,113,113,0.20)" : "none"; }}
              />
              {errors.message && (
                <p className="flex items-center gap-1.5 text-red-400 text-sm">
                  <svg className="w-3.5 h-3.5 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0Zm-8-5a.75.75 0 0 1 .75.75v4.5a.75.75 0 0 1-1.5 0v-4.5A.75.75 0 0 1 10 5Zm0 10a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z" clipRule="evenodd" />
                  </svg>
                  {errors.message}
                </p>
              )}

              {/* Character progress bar */}
              <div className="flex items-center gap-3">
                <div className="flex-1 h-1.5 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.10)" }}>
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{
                      width: `${charPercent}%`,
                      background:
                        charPercent < 50
                          ? "linear-gradient(90deg, #f87171, #fb923c)"
                          : charPercent < 100
                          ? "linear-gradient(90deg, #fb923c, #facc15)"
                          : "linear-gradient(90deg, #34d399, #10b981)",
                    }}
                  />
                </div>
                <span className="text-xs font-mono tabular-nums" style={{ color: message.length >= 30 ? "#34d399" : "rgba(255,255,255,0.40)" }}>
                  {message.length}/30
                </span>
              </div>
            </div>

            {/* Submit button */}
            <button
              type="submit"
              disabled={pending}
              className="relative mt-2 w-full py-4 rounded-2xl font-semibold text-white text-base overflow-hidden transition-all duration-200 active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed"
            >
              <div className="absolute inset-0 transition-all duration-300" style={{ background: "linear-gradient(to right, #7c3aed, #c026d3, #4f46e5)" }} />
              <span className="relative flex items-center justify-center gap-2">
                {pending ? (
                  <>
                    <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Submitting…
                  </>
                ) : (
                  <>
                    Submit Feedback
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 12 3.269 3.125A59.769 59.769 0 0 1 21.485 12 59.768 59.768 0 0 1 3.27 20.875L5.999 12Zm0 0h7.5" />
                    </svg>
                  </>
                )}
              </span>
            </button>
          </form>

          {/* Inline submitted data (after popup dismissed) */}
          {submitted && !showPopup && (
            <div className="mt-8 rounded-2xl p-5" style={{ background: "rgba(16,185,129,0.10)", border: "1px solid rgba(52,211,153,0.25)" }}>
              <p className="text-emerald-400 text-sm font-semibold mb-4 flex items-center gap-2">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm3.857-9.809a.75.75 0 0 0-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 1 0-1.06 1.061l2.5 2.5a.75.75 0 0 0 1.137-.089l4-5.5Z" clipRule="evenodd" />
                </svg>
                Last Submission
              </p>
              <dl className="grid gap-2 text-sm">
                {[
                  { label: "Name", value: submitted.name },
                  { label: "Employee ID", value: submitted.employeeId },
                  { label: "Message", value: submitted.message },
                ].map(({ label, value }) => (
                  <div key={label} className="flex gap-3">
                    <dt className="w-24 shrink-0" style={{ color: "rgba(255,255,255,0.40)" }}>{label}</dt>
                    <dd className="break-words" style={{ color: "rgba(255,255,255,0.80)" }}>{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
        </div>
      </div>

      {/* Success popup */}
      {showPopup && submitted && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-overlay"
          style={{ background: "rgba(0,0,0,0.7)", backdropFilter: "blur(8px)" }}
          onClick={() => setShowPopup(false)}
        >
          <div
            className="w-full max-w-md animate-scale-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="rounded-3xl border shadow-[0_40px_80px_rgba(0,0,0,0.6)] overflow-hidden" style={{ background: "rgba(15,10,30,0.90)", borderColor: "rgba(255,255,255,0.15)" }}>
              <div className="h-1 w-full" style={{ background: "linear-gradient(to right, #7c3aed, #c026d3, #4f46e5)" }} />

              <div className="p-8">
                {/* Checkmark */}
                <div className="flex justify-center mb-6">
                  <div className="relative">
                    <div className="w-20 h-20 rounded-full flex items-center justify-center animate-bounce-check" style={{ background: "linear-gradient(135deg, #34d399, #14b8a6)", boxShadow: "0 8px 25px rgba(52,211,153,0.30)" }}>
                      <svg className="w-10 h-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                      </svg>
                    </div>
                    <div className="absolute inset-0 rounded-full animate-ping" style={{ background: "rgba(52,211,153,0.30)", animationDuration: "1.5s" }} />
                  </div>
                </div>

                <h2 className="text-2xl font-bold text-white text-center mb-1">All done!</h2>
                <p className="text-center mb-8" style={{ color: "rgba(255,255,255,0.50)" }}>Your feedback has been submitted successfully.</p>

                {/* Submitted data */}
                <div className="rounded-2xl p-4 mb-6 space-y-3" style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.10)" }}>
                  {[
                    { label: "Name", value: submitted.name },
                    { label: "Employee ID", value: submitted.employeeId },
                    { label: "Message", value: submitted.message },
                  ].map(({ label, value }) => (
                    <div key={label} className="flex gap-3 text-sm">
                      <span className="w-24 shrink-0" style={{ color: "rgba(255,255,255,0.35)" }}>{label}</span>
                      <span className="break-words flex-1" style={{ color: "rgba(255,255,255,0.80)" }}>{value}</span>
                    </div>
                  ))}
                </div>

                <button
                  onClick={() => setShowPopup(false)}
                  className="relative w-full py-3.5 rounded-2xl font-semibold text-white overflow-hidden active:scale-[0.98] transition-transform"
                >
                  <div className="absolute inset-0" style={{ background: "linear-gradient(to right, #7c3aed, #c026d3, #4f46e5)" }} />
                  <span className="relative">Close</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
