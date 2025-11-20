"use client"

import { AnimatedList } from "./ui/animated-list"

const problems = [
  {
    icon: "📊",
    title: "Missing Real-Time Visibility",
    description: "Factories cannot measure emissions or energy consumption continuously.",
  },
  {
    icon: "📋",
    title: "Manual Reporting is Slow",
    description: "Spreadsheet-based reporting causes errors and delays.",
  },
  {
    icon: "🛡️",
    title: "Regulations Keep Increasing",
    description: "SMEs struggle to meet environmental compliance.",
  },
  {
    icon: "⚙️",
    title: "Optimization Requires Expertise",
    description: "Most plants lack data scientists or sustainability analysts.",
  },
  {
    icon: "💰",
    title: "Enterprise Tools Are Too Expensive",
    description: "Existing ESG platforms are not built for small manufacturers.",
  },
]

export default function Problem() {
  return (
    <section id="problem" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-black text-primary mb-4">
            Why Sustainable Manufacturing Is Difficult for SMEs
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Understanding the challenges manufacturers face today
          </p>
        </div>

        <AnimatedList
          items={problems.map((problem) => (
            <div
              key={problem.title}
              className="p-6 bg-white rounded-lg border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
            >
              <div className="text-4xl mb-4">{problem.icon}</div>
              <h3 className="font-bold text-primary mb-3 text-lg">{problem.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{problem.description}</p>
            </div>
          ))}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6"
        />
      </div>
    </section>
  )
}
