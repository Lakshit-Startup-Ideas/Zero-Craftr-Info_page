const values = [
  'Purpose-built for SME manufacturers',
  'AI forecasting and optimization in one platform',
  'Works with affordable IoT hardware',
  'Designed for low-infrastructure plants',
  'Focused on profitability, not just compliance',
  'Automated ML pipeline and retraining',
  'Lightweight, scalable, and production-ready',
]

export default function UniqueValue() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-100">
      <div className="max-w-4xl mx-auto">
        <h2 className="section-title text-center mb-16">What Makes ZeroCraftr Different</h2>
        <div className="space-y-4">
          {values.map((value, idx) => (
            <div
              key={idx}
              className="flex items-center gap-4 p-4 bg-white rounded-[12px] card-shadow"
            >
              <div className="flex-shrink-0 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">✓</span>
              </div>
              <span className="text-slate-900 font-medium">{value}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
