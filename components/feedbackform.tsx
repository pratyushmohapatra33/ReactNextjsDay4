'use client'

import { useActionState, useEffect, useState } from 'react'
import { submitFeedback, FormState } from '@/actions/feedback'

const initialState: FormState = {}

export default function FeedbackForm() {
  const [state, formAction, pending] = useActionState(submitFeedback, initialState)
  const [showPopup, setShowPopup] = useState(false)
  const [name, setName] = useState('')
  const [employeeId, setEmployeeId] = useState('')
  const [message, setMessage] = useState('')

  useEffect(() => {
    if (state.submissionId) {
      setShowPopup(true)
      setName('')
      setEmployeeId('')
      setMessage('')
    }
  }, [state.submissionId])

  const charPercent = Math.min((message.length / 30) * 100, 100)

  return (
    <>
      {/* Glass card */}
      <div className="animate-slide-up rounded-3xl bg-white/8 backdrop-blur-2xl border border-white/15 shadow-[0_32px_64px_rgba(0,0,0,0.4)] overflow-hidden mb-8">

        {/* Card top accent bar */}
        <div className="h-1 w-full bg-gradient-to-r from-violet-500 via-fuchsia-500 to-indigo-500" />

        <div className="p-8 sm:p-10">
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-1">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-violet-500/30">
                <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 0 1 .865-.501 48.172 48.172 0 0 0 3.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0 0 12 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018Z" />
                </svg>
              </div>
              <h2 className="text-xl font-bold text-white">Submit Feedback</h2>
            </div>
            <p className="text-white/40 text-sm ml-12">Fill in the form below to share your thoughts</p>
          </div>

          <form action={formAction} className="flex flex-col gap-6">

            {/* Name field */}
            <div className="flex flex-col gap-2">
              <label htmlFor="name" className="text-sm font-semibold text-white/80 tracking-wide uppercase">
                Full Name
              </label>
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30">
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
                  onChange={(e) => setName(e.target.value)}
                  className={`w-full pl-11 pr-4 py-3.5 rounded-xl bg-white/8 border text-white placeholder:text-white/25 outline-none transition-all duration-200 focus:bg-white/12 focus:border-violet-400/70 focus:ring-2 focus:ring-violet-400/20 ${
                    state.errors?.name
                      ? 'border-red-400/70 ring-2 ring-red-400/20'
                      : 'border-white/12 hover:border-white/25'
                  }`}
                />
              </div>
              {state.errors?.name && (
                <p className="flex items-center gap-1.5 text-red-400 text-sm">
                  <svg className="w-3.5 h-3.5 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0Zm-8-5a.75.75 0 0 1 .75.75v4.5a.75.75 0 0 1-1.5 0v-4.5A.75.75 0 0 1 10 5Zm0 10a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z" clipRule="evenodd" />
                  </svg>
                  {state.errors.name}
                </p>
              )}
            </div>

            {/* Employee ID field */}
            <div className="flex flex-col gap-2">
              <label htmlFor="employeeId" className="text-sm font-semibold text-white/80 tracking-wide uppercase">
                Employee ID
              </label>
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30">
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
                  onChange={(e) => setEmployeeId(e.target.value)}
                  className={`w-full pl-11 pr-4 py-3.5 rounded-xl bg-white/8 border text-white placeholder:text-white/25 outline-none transition-all duration-200 focus:bg-white/12 focus:border-violet-400/70 focus:ring-2 focus:ring-violet-400/20 ${
                    state.errors?.employeeId
                      ? 'border-red-400/70 ring-2 ring-red-400/20'
                      : 'border-white/12 hover:border-white/25'
                  }`}
                />
              </div>
              {state.errors?.employeeId && (
                <p className="flex items-center gap-1.5 text-red-400 text-sm">
                  <svg className="w-3.5 h-3.5 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0Zm-8-5a.75.75 0 0 1 .75.75v4.5a.75.75 0 0 1-1.5 0v-4.5A.75.75 0 0 1 10 5Zm0 10a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z" clipRule="evenodd" />
                  </svg>
                  {state.errors.employeeId}
                </p>
              )}
            </div>

            {/* Message field */}
            <div className="flex flex-col gap-2">
              <label htmlFor="message" className="text-sm font-semibold text-white/80 tracking-wide uppercase">
                Feedback Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                placeholder="Share your thoughts, suggestions, or experiences… (min 30 characters)"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className={`w-full px-4 py-3.5 rounded-xl bg-white/8 border text-white placeholder:text-white/25 outline-none transition-all duration-200 focus:bg-white/12 focus:border-violet-400/70 focus:ring-2 focus:ring-violet-400/20 resize-none ${
                  state.errors?.message
                    ? 'border-red-400/70 ring-2 ring-red-400/20'
                    : 'border-white/12 hover:border-white/25'
                }`}
              />
              {state.errors?.message && (
                <p className="flex items-center gap-1.5 text-red-400 text-sm">
                  <svg className="w-3.5 h-3.5 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0Zm-8-5a.75.75 0 0 1 .75.75v4.5a.75.75 0 0 1-1.5 0v-4.5A.75.75 0 0 1 10 5Zm0 10a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z" clipRule="evenodd" />
                  </svg>
                  {state.errors.message}
                </p>
              )}

              {/* Character progress bar */}
              <div className="flex items-center gap-3">
                <div className="flex-1 h-1.5 rounded-full bg-white/10 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{
                      width: `${charPercent}%`,
                      background:
                        charPercent < 50
                          ? 'linear-gradient(90deg, #f87171, #fb923c)'
                          : charPercent < 100
                          ? 'linear-gradient(90deg, #fb923c, #facc15)'
                          : 'linear-gradient(90deg, #34d399, #10b981)',
                    }}
                  />
                </div>
                <span className={`text-xs font-mono tabular-nums ${message.length >= 30 ? 'text-emerald-400' : 'text-white/40'}`}>
                  {message.length}/30
                </span>
              </div>
            </div>

            {/* Submit button */}
            <button
              type="submit"
              disabled={pending}
              className="relative mt-2 w-full py-4 rounded-2xl font-semibold text-white text-base overflow-hidden group disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-200 active:scale-[0.98]"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-violet-600 via-fuchsia-600 to-indigo-600 group-hover:from-violet-500 group-hover:via-fuchsia-500 group-hover:to-indigo-500 transition-all duration-300" />
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: 'radial-gradient(ellipse at center, rgba(255,255,255,0.15) 0%, transparent 70%)' }}
              />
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
                    <svg className="w-4 h-4 transition-transform group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 12 3.269 3.125A59.769 59.769 0 0 1 21.485 12 59.768 59.768 0 0 1 3.27 20.875L5.999 12Zm0 0h7.5" />
                    </svg>
                  </>
                )}
              </span>
            </button>
          </form>

          {/* Inline submitted data (after popup dismissed) */}
          {state.submitted && !showPopup && (
            <div className="mt-8 rounded-2xl bg-emerald-500/10 border border-emerald-400/25 p-5">
              <p className="text-emerald-400 text-sm font-semibold mb-4 flex items-center gap-2">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm3.857-9.809a.75.75 0 0 0-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 1 0-1.06 1.061l2.5 2.5a.75.75 0 0 0 1.137-.089l4-5.5Z" clipRule="evenodd" />
                </svg>
                Last Submission
              </p>
              <dl className="grid gap-2 text-sm">
                {[
                  { label: 'Name', value: state.submitted.name },
                  { label: 'Employee ID', value: state.submitted.employeeId },
                  { label: 'Message', value: state.submitted.message },
                ].map(({ label, value }) => (
                  <div key={label} className="flex gap-3">
                    <dt className="text-white/40 w-24 shrink-0">{label}</dt>
                    <dd className="text-white/80 break-words">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
        </div>
      </div>

      {/* Success popup */}
      {showPopup && state.submitted && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-overlay"
          style={{ background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(8px)' }}
          onClick={() => setShowPopup(false)}
        >
          <div
            className="w-full max-w-md animate-scale-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="rounded-3xl bg-[#0f0a1e]/90 border border-white/15 shadow-[0_40px_80px_rgba(0,0,0,0.6)] overflow-hidden">
              <div className="h-1 w-full bg-gradient-to-r from-violet-500 via-fuchsia-500 to-indigo-500" />

              <div className="p-8">
                {/* Checkmark */}
                <div className="flex justify-center mb-6">
                  <div className="relative">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center shadow-xl shadow-emerald-500/30 animate-bounce-check">
                      <svg className="w-10 h-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                      </svg>
                    </div>
                    <div className="absolute inset-0 rounded-full bg-emerald-400/30 animate-ping" style={{ animationDuration: '1.5s' }} />
                  </div>
                </div>

                <h2 className="text-2xl font-bold text-white text-center mb-1">All done!</h2>
                <p className="text-white/50 text-center mb-8">Your feedback has been submitted successfully.</p>

                {/* Submitted data */}
                <div className="rounded-2xl bg-white/6 border border-white/10 p-4 mb-6 space-y-3">
                  {[
                    { label: 'Name', value: state.submitted.name },
                    { label: 'Employee ID', value: state.submitted.employeeId },
                    { label: 'Message', value: state.submitted.message },
                  ].map(({ label, value }) => (
                    <div key={label} className="flex gap-3 text-sm">
                      <span className="text-white/35 w-24 shrink-0">{label}</span>
                      <span className="text-white/80 break-words flex-1">{value}</span>
                    </div>
                  ))}
                </div>

                <button
                  onClick={() => setShowPopup(false)}
                  className="relative w-full py-3.5 rounded-2xl font-semibold text-white overflow-hidden group active:scale-[0.98] transition-transform"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-violet-600 via-fuchsia-600 to-indigo-600 group-hover:brightness-110 transition-all duration-200" />
                  <span className="relative">Close</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
