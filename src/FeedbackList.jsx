export default function FeedbackList({ feedbacks }) {
  return (
    <div className="animate-slide-up" style={{ animationDelay: "0.1s" }}>
      <div className="flex items-center gap-3 mb-5">
        <h2 className="text-lg font-bold" style={{ color: "rgba(255,255,255,0.80)" }}>Submitted Feedbacks</h2>
        <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold tabular-nums" style={{ background: "rgba(255,255,255,0.10)", border: "1px solid rgba(255,255,255,0.15)", color: "rgba(255,255,255,0.50)" }}>
          {feedbacks.length}
        </span>
      </div>

      {feedbacks.length === 0 ? (
        <div className="rounded-3xl p-10 text-center" style={{ background: "rgba(255,255,255,0.05)", border: "1px dashed rgba(255,255,255,0.10)" }}>
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center mx-auto mb-3" style={{ background: "rgba(255,255,255,0.08)" }}>
            <svg className="w-6 h-6" style={{ color: "rgba(255,255,255,0.25)" }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H8.25m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H12m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 0 1-2.555-.337A5.972 5.972 0 0 1 5.41 20.97a5.969 5.969 0 0 1-.474-.065 4.48 4.48 0 0 0 .978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25Z" />
            </svg>
          </div>
          <p className="text-sm" style={{ color: "rgba(255,255,255,0.30)" }}>No feedbacks yet — be the first!</p>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {feedbacks.map((feedback, index) => {
            const initials = feedback.name
              .split(" ")
              .map((n) => n[0])
              .join("")
              .slice(0, 2)
              .toUpperCase();

            const gradients = [
              "linear-gradient(135deg, #7c3aed, #4f46e5)",
              "linear-gradient(135deg, #c026d3, #9333ea)",
              "linear-gradient(135deg, #4f46e5, #0891b2)",
              "linear-gradient(135deg, #ec4899, #f43f5e)",
              "linear-gradient(135deg, #14b8a6, #10b981)",
            ];
            const gradient = gradients[index % gradients.length];

            return (
              <div
                key={index}
                className="rounded-2xl p-5 transition-all duration-200"
                style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.10)" }}
                onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(255,255,255,0.09)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.20)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(255,255,255,0.06)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.10)"; }}
              >
                <div className="flex items-start gap-4">
                  {/* Avatar */}
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white text-xs font-bold shrink-0 shadow-lg" style={{ background: gradient }}>
                    {initials}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="font-semibold text-white truncate">{feedback.name}</span>
                        <span className="shrink-0 px-2 py-0.5 rounded-full text-xs" style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.10)", color: "rgba(255,255,255,0.40)" }}>
                          {feedback.employeeId}
                        </span>
                      </div>
                      <time className="text-xs shrink-0 tabular-nums" style={{ color: "rgba(255,255,255,0.25)" }}>
                        {new Date(feedback.submittedAt).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </time>
                    </div>
                    <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.55)" }}>{feedback.message}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
