"use client"

export default function Footer() {
  const footerLinks = [
    {
      title: "Company",
      links: [
        { label: "About", href: "#about" },
        { label: "Features", href: "#features" },
        { label: "Roadmap", href: "#roadmap" },
      ],
    },
    {
      title: "Contact",
      links: [
        { label: "Email", href: "mailto:zerocraftr2025@gmail.com" },
        { label: "LinkedIn", href: "#", external: true },
        { label: "GitHub", href: "#", external: true },
      ],
    },
  ]

  return (
    <footer className="bg-primary text-white py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gradient-to-br from-white to-secondary rounded-full flex items-center justify-center">
                <span className="text-primary font-extrabold text-xs">ZC</span>
              </div>
              <span className="font-extrabold text-lg">ZeroCraftr</span>
            </div>
            <p className="text-sm text-gray-300">AI and IoT for sustainable manufacturing</p>
          </div>

          {footerLinks.map((column, idx) => (
            <div key={idx}>
              <h4 className="font-semibold mb-4 text-lg">{column.title}</h4>
              <ul className="space-y-2 text-sm">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target={link.external ? "_blank" : undefined}
                      rel={link.external ? "noopener noreferrer" : undefined}
                      className="text-gray-300 hover:text-white transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="space-y-4">
            <h4 className="font-semibold text-lg">Early Access</h4>
            <p className="text-sm text-gray-300">Join our growing community</p>
            <a
              href="mailto:zerocraftr2025@gmail.com?subject=ZeroCraftr%20Early%20Access"
              className="inline-flex items-center gap-2 px-4 py-2 bg-white text-primary rounded-lg font-semibold hover:bg-gray-100 transition-all text-sm"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
              Sign Up
            </a>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-300 gap-4">
            <p>© 2025 ZeroCraftr. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white transition">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-white transition">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
