const features = [
  {
    title: 'IoT Device Integration',
    icon: '🔌',
    points: [
      'Compatible with energy meters, carbon emission sensors, waste tracking devices',
      'Supports MQTT, LoRaWAN, Wi-Fi',
      'Setup in minutes',
    ],
  },
  {
    title: 'Real-Time Monitoring Dashboard',
    icon: '📈',
    points: [
      'Live charts for energy, carbon, waste',
      'Machine-level breakdown',
      'Custom alert thresholds',
    ],
  },
  {
    title: 'AI Forecasting Engine',
    icon: '🧠',
    points: [
      'LSTM + Prophet + Random Forest hybrid',
      'Predict energy demand',
      'Forecast emission spikes',
    ],
  },
  {
    title: 'Optimization Engine',
    icon: '✨',
    points: [
      'Optuna-powered optimization',
      'Suggests actionable steps',
      'Detects inefficiencies',
    ],
  },
  {
    title: 'Automated Reporting',
    icon: '📄',
    points: [
      'Weekly and monthly PDF reports',
      'Ready for audits and compliance',
      'Includes carbon footprint summaries',
    ],
  },
  {
    title: 'AI Insights Generator',
    icon: '💡',
    points: [
      'Local transformer model',
      'Generates improvement insights',
      'Explains anomalies',
    ],
  },
]

export default function Features() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="section-title text-center mb-16">Platform Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className="p-8 bg-white border-2 border-gray-200 rounded-[12px] card-shadow hover:border-slate-900 transition-all"
            >
              <div className="text-5xl mb-6">{feature.icon}</div>
              <h3 className="font-bold text-slate-900 mb-4 text-xl">{feature.title}</h3>
              <ul className="space-y-3">
                {feature.points.map((point, pidx) => (
                  <li key={pidx} className="text-gray-600 text-sm leading-relaxed flex items-start gap-3">
                    <span className="text-green-500 font-bold mt-1">•</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
