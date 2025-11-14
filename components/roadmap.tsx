export default function Roadmap() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-100">
      <div className="max-w-6xl mx-auto">
        <h2 className="section-title text-center mb-16">Current Status and Roadmap</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-slate-900 mb-6">✓ Completed</h3>
            <div className="space-y-3">
              {['Forecasting engine', 'Optimization engine', 'Generative insights', 'Retraining pipeline', 'Model registry', 'CI/CD and cloud deployment'].map((item, idx) => (
                <div key={idx} className="flex items-center gap-3 p-3 bg-white rounded-[12px] card-shadow">
                  <span className="text-green-500 font-bold text-lg">✓</span>
                  <span className="text-black">{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-slate-900 mb-6">🚀 Upcoming</h3>
            <div className="space-y-3">
              {['SME pilot program', 'IoT partner integrations', 'ZeroCraftr mobile app', 'Multi-factory support', 'Customer deployment trials'].map((item, idx) => (
                <div key={idx} className="flex items-center gap-3 p-3 bg-white rounded-[12px] card-shadow">
                  <span className="text-teal-600 font-bold text-lg">→</span>
                  <span className="text-black">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
