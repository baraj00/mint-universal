export function Features() {
  const features = [
    {
      icon: "⛓️",
      title: "Chained PSBTs",
      description: "Mint 1-25 tokens in a single flow with linked transactions. Sequential signing with progress tracking and automatic fee calculation.",
      highlight: "Advanced Technology"
    },
    {
      icon: "🌐",
      title: "Universal Wallet Support",
      description: "Works with Unisat, Xverse, OKX, Phantom, Magic Eden, and more. Automatic wallet detection and unified signing interface.",
      highlight: "6+ Wallets"
    },
    {
      icon: "🔒",
      title: "100% Client-Side",
      description: "All PSBT construction happens in your browser. No backend required for maximum privacy and security.",
      highlight: "Zero Trust"
    }
  ]

  return (
    <section id="features" className="py-24 px-4 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-40 left-20 w-64 h-64 rounded-full bg-orange-500/3 blur-3xl"></div>
        <div className="absolute bottom-40 right-20 w-80 h-80 rounded-full bg-yellow-500/3 blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <div className="inline-flex items-center bg-orange-500/10 border border-orange-500/20 rounded-full px-6 py-3 mb-8">
            <span className="text-orange-400 font-semibold">Why Choose Our Platform</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-black text-center text-white mb-8">
            Powerful Minting,
            <br />
            <span className="bitcoin-text-gradient">Universal Compatibility</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Built for the next generation of Bitcoin DeFi. Our platform combines cutting-edge technology with seamless user experience.
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="group relative glass-effect border border-white/10 hover:border-orange-500/30 rounded-3xl p-8 transition-all duration-500 card-hover"
              style={{animationDelay: `${index * 0.2}s`}}
            >
              {/* Feature highlight badge */}
              <div className="absolute -top-3 left-6">
                <span className="inline-flex items-center bg-orange-500/20 border border-orange-500/30 text-orange-400 px-3 py-1 rounded-full text-xs font-semibold">
                  {feature.highlight}
                </span>
              </div>

              <div className="text-5xl mb-6 group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-orange-400 transition-colors duration-300">
                {feature.title}
              </h3>
              
              <p className="text-gray-300 leading-relaxed mb-6">
                {feature.description}
              </p>

              {/* Learn more link */}
              <div className="flex items-center text-orange-400 font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="mr-2">Learn more</span>
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>

              {/* Decorative gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 via-transparent to-yellow-500/5 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>
          ))}
        </div>

        {/* Additional features grid */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { number: "1-25", label: "Tokens per tx" },
            { number: "<2s", label: "Avg mint time" },
            { number: "99.9%", label: "Uptime" },
            { number: "24/7", label: "Support" }
          ].map((stat, index) => (
            <div key={index} className="glass-effect border border-white/5 rounded-2xl p-6 hover:border-orange-500/20 transition-all duration-300">
              <div className="text-3xl font-black bitcoin-text-gradient mb-2">{stat.number}</div>
              <div className="text-gray-400 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Call to action */}
        <div className="mt-20 text-center">
          <div className="glass-effect border border-white/10 rounded-3xl p-12 max-w-4xl mx-auto">
            <h3 className="text-3xl font-bold text-white mb-4">Ready to Start Building?</h3>
            <p className="text-xl text-gray-300 mb-8">
              Join thousands of developers already building on Bitcoin with our platform.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-4 bitcoin-gradient text-white font-bold rounded-2xl hover:opacity-90 transition-all duration-300 glow-effect">
                Start Building
              </button>
              <a href="https://github.com/The-Universal-BRC-20-Extension/Simplicity" target="_blank" rel="noopener noreferrer" className="px-8 py-4 glass-effect border border-white/20 text-white font-semibold rounded-2xl hover:border-orange-500/50 transition-all duration-300">
                View API Docs
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}