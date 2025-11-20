"use client"

const values = [
  "Purpose-built for SME manufacturers",
  "AI forecasting and optimization in one platform",
  "Works with affordable IoT hardware",
  "Designed for low-infrastructure plants",
  "Focused on profitability, not just compliance",
  "Automated ML pipeline and retraining",
  "Lightweight, scalable, and production-ready",
]

export default function UniqueValue() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-surface">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-black text-primary mb-4">What Makes ZeroCraftr Different</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">Built specifically for growing manufacturers</p>
        </div>

        <div className="space-y-4">
          {values.map((value, idx) => (
            <div
              key={idx}
              className="flex items-center gap-4 p-4 bg-white rounded-lg border border-gray-100 hover:shadow-md hover:border-primary transition-all duration-300 animate-fade-in"
              style={{ animationDelay: `${idx * 0.08}s` }}
            >
              <div className="flex-shrink-0 w-6 h-6 bg-secondary rounded-full flex items-center justify-center">
                <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <span className="text-primary font-medium">{value}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
