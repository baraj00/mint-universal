export function Footer() {
  return (
    <footer className="relative py-20 px-4 border-t border-white/10 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-orange-500/50 to-transparent"></div>
        <div className="absolute top-10 right-10 w-32 h-32 rounded-full bg-orange-500/5 blur-2xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          {/* Brand section */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-4 mb-6">
              <div className="relative">
                <div className="w-12 h-12 bitcoin-gradient rounded-2xl flex items-center justify-center shadow-lg">
                  <span className="text-white font-black text-xl">₿</span>
                </div>
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-400 rounded-full pulse-glow"></div>
              </div>
              <div>
                <h3 className="text-2xl font-black text-white">Bitcoin Mint</h3>
                <p className="text-orange-400 font-medium">BRC-20 Platform</p>
              </div>
            </div>
            
            <p className="text-gray-400 mb-8 max-w-lg leading-relaxed">
              The most advanced SDK for minting, swapping, and managing your BRC-20 projects. 
              Built for developers, designed for the future of Bitcoin DeFi.
            </p>
            
            <div className="flex items-center space-x-4 mb-8">
              <div className="flex items-center space-x-2 text-sm">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-green-400 font-medium">Bitcoin Mainnet</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-500">
                <span>•</span>
                <span>Block height: 815,234</span>
              </div>
            </div>

            {/* Social links */}
            <div className="flex items-center space-x-4">
              {[
                { icon: "🐦", label: "Twitter", href: "https://x.com/Universal_fdn" },
                { icon: "📱", label: "Discord", href: "https://discord.gg/universalprotocol" },
                { icon: "📚", label: "GitHub", href: "https://github.com/The-Universal-BRC-20-Extension" },
                { icon: "📖", label: "Docs", href: "https://whitenode.co/docs" }
              ].map((social, index) => (
                <a 
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 glass-effect border border-white/10 rounded-xl flex items-center justify-center hover:border-orange-500/50 transition-all duration-300 group"
                >
                  <span className="group-hover:scale-110 transition-transform duration-300">{social.icon}</span>
                </a>
              ))}
            </div>
          </div>
          
          {/* Links sections */}
          <div className="space-y-8 lg:space-y-0 lg:contents">
            <div>
              <h4 className="font-bold text-white mb-6 text-lg">Product</h4>
              <ul className="space-y-3 text-gray-400">
                {[
                  { name: "Mint BRC-20", href: "#mint" },
                  { name: "Features", href: "#features" },
                  { name: "Analytics", href: "#analytics" },
                  { name: "Pricing", href: "#pricing" }
                ].map((link, index) => (
                  <li key={index}>
                    <a href={link.href} className="hover:text-orange-400 transition-colors duration-300 flex items-center group">
                      <span>{link.name}</span>
                      <svg className="w-3 h-3 ml-1 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold text-white mb-6 text-lg">Developers</h4>
              <ul className="space-y-3 text-gray-400">
                {[
                  { name: "Documentation", href: "https://whitenode.co/docs" },
                  { name: "API Reference", href: "https://github.com/The-Universal-BRC-20-Extension/Simplicity" },
                  { name: "SDK Guide", href: "https://whitenode.co/docs" },
                  { name: "Examples", href: "https://github.com/The-Universal-BRC-20-Extension/Simplicity/tree/main/tests" }
                ].map((link, index) => (
                  <li key={index}>
                    <a href={link.href} target="_blank" rel="noopener noreferrer" className="hover:text-orange-400 transition-colors duration-300 flex items-center group">
                      <span>{link.name}</span>
                      <svg className="w-3 h-3 ml-1 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        
        {/* Bottom section */}
        <div className="border-t border-white/10 mt-16 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-8 text-sm text-gray-500">
              <p>&copy; 2024 Bitcoin Mint Platform. Built for the Bitcoin ecosystem.</p>
              <div className="flex items-center space-x-4">
                <a href="#" className="hover:text-orange-400 transition-colors">Privacy</a>
                <a href="#" className="hover:text-orange-400 transition-colors">Terms</a>
                <a href="#" className="hover:text-orange-400 transition-colors">Security</a>
              </div>
            </div>
            
            <div className="flex items-center space-x-4 text-sm">
              <div className="flex items-center space-x-2 text-gray-400">
                <span>Built with</span>
                <span className="text-orange-400">♥</span>
                <span>on Bitcoin</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}