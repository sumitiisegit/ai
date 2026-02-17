export default function PlayExplore() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">Play & Explore</h1>
        <p className="text-slate-600 mt-1">AI games for kids and try-it-yourself experiments.</p>
      </div>

      <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-4">
        {['AI games for kids', 'AI-powered experiments'].map((tab, i) => (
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
        <h2 className="text-lg font-semibold text-slate-900 mb-2">AI games for kids</h2>
        <p className="text-slate-600 mb-4">Educational games (maths, science, English). Filter by age: 5–10, 11–16, 17+.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="border border-slate-200 rounded-lg p-4">
              <h3 className="font-medium text-slate-900">Game name {i}</h3>
              <p className="text-sm text-slate-500">Subject · Age range</p>
              <button type="button" className="mt-2 text-indigo-600 font-medium text-sm hover:underline">
                Play
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900 mb-2">AI-powered experiments</h2>
        <p className="text-slate-600 mb-4">Small try-it-yourself experiences: text generation, image or code demos.</p>
        <div className="space-y-2 text-slate-600">
          <p>· Text generation demo (placeholder)</p>
          <p>· Image or code demo (placeholder)</p>
        </div>
      </section>
    </div>
  )
}
