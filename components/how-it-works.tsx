const steps = [
  {
    title: 'Connect Sensors',
    icon: '🔗',
    description: 'Install IoT devices at your facility',
  },
  {
    title: 'Collect Data Automatically',
    icon: '📊',
    description: 'Real-time data collection begins',
  },
  {
    title: 'AI Forecasts and Optimizes',
    icon: '🚀',
    description: 'Get actionable insights instantly',
  },
]

export default function HowItWorks() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="section-title text-center mb-16">How ZeroCraftr Works</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, idx) => (
            <div key={idx} className="relative">
              <div className="text-center space-y-4">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-teal-100 rounded-full text-4xl">
                  {step.icon}
                </div>
                <h3 className="font-bold text-slate-900 text-xl">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
              </div>
              {idx < steps.length - 1 && (
                <div className="hidden md:block absolute top-1/3 right-0 w-16 h-1 bg-gradient-to-r from-teal-600 to-green-500 transform translate-x-full"></div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
