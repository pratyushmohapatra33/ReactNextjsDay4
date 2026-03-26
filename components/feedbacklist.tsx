import { getFeedbacks } from '@/actions/feedback'

export default async function FeedbackList() {
  const feedbacks = await getFeedbacks()

  return (
    <div className="animate-slide-up" style={{ animationDelay: '0.1s' }}>
      <div className="flex items-center gap-3 mb-5">
        <h2 className="text-lg font-bold text-white/80">Submitted Feedbacks</h2>
        <span className="px-2.5 py-0.5 rounded-full bg-white/10 border border-white/15 text-white/50 text-xs font-semibold tabular-nums">
          {feedbacks.length}
        </span>
      </div>

      {feedbacks.length === 0 ? (
        <div className="rounded-3xl bg-white/5 border border-white/10 border-dashed p-10 text-center">
          <div className="w-12 h-12 rounded-2xl bg-white/8 flex items-center justify-center mx-auto mb-3">
            <svg className="w-6 h-6 text-white/25" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H8.25m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H12m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 0 1-2.555-.337A5.972 5.972 0 0 1 5.41 20.97a5.969 5.969 0 0 1-.474-.065 4.48 4.48 0 0 0 .978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25Z" />
            </svg>
          </div>
          <p className="text-white/30 text-sm">No feedbacks yet — be the first!</p>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {feedbacks.map((feedback, index) => {
            const initials = feedback.name
              .split(' ')
              .map((n) => n[0])
              .join('')
              .slice(0, 2)
              .toUpperCase()

            const gradients = [
              'from-violet-500 to-indigo-600',
              'from-fuchsia-500 to-purple-600',
              'from-indigo-500 to-cyan-600',
              'from-pink-500 to-rose-600',
              'from-teal-500 to-emerald-600',
            ]
            const gradient = gradients[index % gradients.length]

            return (
              <div
                key={index}
                className="rounded-2xl bg-white/6 border border-white/10 p-5 hover:bg-white/9 hover:border-white/20 transition-all duration-200 group"
              >
                <div className="flex items-start gap-4">
                  {/* Avatar */}
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center text-white text-xs font-bold shrink-0 shadow-lg`}>
                    {initials}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="font-semibold text-white truncate">{feedback.name}</span>
                        <span className="shrink-0 px-2 py-0.5 rounded-full bg-white/8 border border-white/10 text-white/40 text-xs">
                          {feedback.employeeId}
                        </span>
                      </div>
                      <time className="text-xs text-white/25 shrink-0 tabular-nums">
                        {new Date(feedback.submittedAt).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </time>
                    </div>
                    <p className="text-white/55 text-sm leading-relaxed">{feedback.message}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
