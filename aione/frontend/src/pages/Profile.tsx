export default function Profile() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">My Profile</h1>
        <p className="text-slate-600 mt-1">Profile, quiz preferences, and saved items.</p>
      </div>

      <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-4">
        {['Profile & preferences', 'Quiz & preferences', 'Saved items'].map((tab, i) => (
          <button
            key={i}
            type="button"
            className={`px-4 py-2 rounded-lg font-medium text-sm ${
              i === 0 ? 'bg-indigo-100 text-indigo-700' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <section className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900 mb-4">Profile & preferences</h2>
        <p className="text-slate-600">Basic user info (name, email, avatar). Segment and interests will be shown here.</p>
        <div className="mt-4 p-4 bg-slate-50 rounded-lg text-sm text-slate-600">
          Placeholder: name, email, segment, interests, time_commitment
        </div>
      </section>

      <section className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900 mb-4">Quiz & preferences</h2>
        <p className="text-slate-600 mb-4">Retake the quiz to update your preferences.</p>
        <button
          type="button"
          className="px-4 py-2 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition-colors"
        >
          Take the quiz again
        </button>
      </section>

      <section className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900 mb-4">Saved items</h2>
        <p className="text-slate-600 mb-2">Saved courses, tools, games, and news/research items.</p>
        <ul className="text-sm text-slate-500 space-y-1">
          <li>· Saved courses (placeholder)</li>
          <li>· Saved tools (placeholder)</li>
          <li>· Saved games (placeholder)</li>
          <li>· Saved news/research (placeholder)</li>
        </ul>
      </section>
    </div>
  )
}
