"use client"

export default function Mission() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-primary text-white">
      <div className="max-w-4xl mx-auto text-center space-y-8">
        <h2 className="text-4xl lg:text-5xl font-black text-white text-balance">
          Building the Future of Sustainable Manufacturing
        </h2>

        <p className="text-lg text-gray-100 leading-relaxed max-w-3xl mx-auto">
          ZeroCraftr aims to make sustainability intelligence accessible and affordable for every emerging manufacturer.
          Our goal is to help factories reduce operational costs while meeting environmental goals, using a powerful but
          easy-to-use AI and IoT ecosystem.
        </p>

        <div className="absolute inset-0 opacity-5 overflow-hidden pointer-events-none">
          <div className="absolute top-10 left-10 w-40 h-40 bg-secondary rounded-full blur-3xl animate-float" />
          <div
            className="absolute bottom-10 right-10 w-40 h-40 bg-accent rounded-full blur-3xl animate-float"
            style={{ animationDelay: "-1s" }}
          />
        </div>
      </div>
    </section>
  )
}
