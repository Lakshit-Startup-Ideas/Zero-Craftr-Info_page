"use client"

const steps = [
  {
    title: "Connect Sensors",
    icon: "🔗",
    description: "Install IoT devices at your facility",
  },
  {
    title: "Collect Data Automatically",
    icon: "📊",
    description: "Real-time data collection begins",
  },
  {
    title: "AI Forecasts and Optimizes",
    icon: "🚀",
    description: "Get actionable insights instantly",
  },
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-black text-primary mb-4">How ZeroCraftr Works</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">Simple, powerful, and fast</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, idx) => (
            <div key={idx} className="relative animate-fade-in" style={{ animationDelay: `${idx * 0.1}s` }}>
              <div className="text-center space-y-4">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-accent to-secondary rounded-full text-5xl shadow-lg hover:shadow-xl transition-all">
                  {step.icon}
                </div>
                <h3 className="font-bold text-primary text-xl">{step.title}</h3>
                <p className="text-gray-600 leading-relaxed">{step.description}</p>
              </div>

              {idx < steps.length - 1 && (
                <div className="hidden md:block absolute top-8 right-0 translate-x-16 animate-float">
                  <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
