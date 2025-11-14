export default function Contact() {
  const handleEmailClick = () => {
    window.location.href = 'mailto:zerocraftr2025@gmail.com?subject=ZeroCraftr%20Early%20Access'
  }

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-4xl mx-auto">
        <div className="relative bg-gray-100 rounded-[16px] p-12 shadow-[0_2px_8px_rgba(0,0,0,0.08)] overflow-hidden">
          {/* Background illustration */}
          <svg className="absolute inset-0 w-full h-full opacity-10" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="dots" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                <circle cx="20" cy="20" r="2" fill="#0A1A2F" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#dots)" />
          </svg>
          
          <div className="relative z-10 text-center space-y-6">
            <h2 className="text-3xl lg:text-4xl font-extrabold text-slate-900">Get in Touch</h2>
            
            <div className="space-y-4">
              <div>
                <p className="text-gray-600 text-sm mb-2">Email</p>
                <a href="mailto:zerocraftr2025@gmail.com" className="text-lg font-semibold text-teal-600 hover:underline">
                  zerocraftr2025@gmail.com
                </a>
              </div>
              
              <div>
                <p className="text-gray-600 text-sm mb-2">Founder</p>
                <p className="text-lg font-semibold text-slate-900">Lakshit Mathur</p>
              </div>
            </div>
            
            <button
              onClick={handleEmailClick}
              className="px-6 py-3 bg-slate-900 text-white rounded-[12px] font-semibold hover:opacity-90 transition-all inline-block mt-6"
            >
              Join Early Access
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
