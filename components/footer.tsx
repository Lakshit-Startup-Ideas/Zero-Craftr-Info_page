export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gradient-to-br from-white to-green-500 rounded-full flex items-center justify-center">
                <span className="text-slate-900 font-extrabold text-xs">ZC</span>
              </div>
              <span className="font-extrabold text-lg">ZeroCraftr</span>
            </div>
            <p className="text-sm text-gray-300">AI and IoT for sustainable manufacturing</p>
          </div>
          
          {/* Links */}
          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#about" className="text-gray-300 hover:text-white transition">About</a></li>
              <li><a href="#features" className="text-gray-300 hover:text-white transition">Features</a></li>
              <li><a href="#roadmap" className="text-gray-300 hover:text-white transition">Roadmap</a></li>
            </ul>
          </div>
          
          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="mailto:zerocraftr2025@gmail.com" className="text-gray-300 hover:text-white transition">Email</a></li>
              <li><a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-white transition">LinkedIn</a></li>
              <li><a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-white transition">GitHub</a></li>
            </ul>
          </div>
          
          {/* Newsletter */}
          <div>
            <h4 className="font-semibold mb-4">Early Access</h4>
            <p className="text-sm text-gray-300 mb-4">Join our early access program</p>
            <a href="mailto:zerocraftr2025@gmail.com?subject=ZeroCraftr%20Early%20Access" className="inline-block px-6 py-3 bg-white border-2 border-slate-900 text-slate-900 rounded-[12px] font-semibold hover:bg-gray-100 transition-all text-sm py-2 px-4">
              Sign Up
            </a>
          </div>
        </div>
        
        {/* Divider */}
        <div className="border-t border-gray-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-300">
            <p>© 2025 ZeroCraftr. All rights reserved.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-white transition">Privacy Policy</a>
              <a href="#" className="hover:text-white transition">Terms of Service</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
