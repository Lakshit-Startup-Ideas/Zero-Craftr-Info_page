const problems = [
  {
    icon: '📊',
    title: 'Missing Real-Time Visibility',
    description: 'Factories cannot measure emissions or energy consumption continuously.',
  },
  {
    icon: '📋',
    title: 'Manual Reporting is Slow',
    description: 'Spreadsheet-based reporting causes errors and delays.',
  },
  {
    icon: '🛡️',
    title: 'Regulations Keep Increasing',
    description: 'SMEs struggle to meet environmental compliance.',
  },
  {
    icon: '⚙️',
    title: 'Optimization Requires Expertise',
    description: 'Most plants lack data scientists or sustainability analysts.',
  },
  {
    icon: '💰',
    title: 'Enterprise Tools Are Too Expensive',
    description: 'Existing ESG platforms are not built for small manufacturers.',
  },
]

export default function Problem() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="section-title text-center mb-16">Why Sustainable Manufacturing Is Difficult for SMEs</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {problems.map((problem, idx) => (
            <div
              key={idx}
              className="p-6 bg-gray-100 rounded-[12px] card-shadow hover:shadow-[0_8px_16px_rgba(0,0,0,0.12)] transition-all"
            >
              <div className="text-4xl mb-4">{problem.icon}</div>
              <h3 className="font-bold text-slate-900 mb-3 text-lg">{problem.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{problem.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
