'use client'

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 px-4 overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 rounded-full bitcoin-gradient opacity-20 blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 rounded-full bg-orange-500 opacity-10 blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-gradient-to-r from-orange-400/5 to-yellow-400/5 blur-3xl animate-ping"></div>
      </div>

      <div className="relative max-w-6xl mx-auto text-center">
        {/* Main heading with enhanced styling */}
        <div className="animate-slide-up">
          <div className="inline-flex items-center bg-black/20 border border-orange-500/20 rounded-full px-4 py-2 mb-8">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse mr-2"></span>
            <span className="text-green-400 text-sm font-medium">Live on Bitcoin Mainnet</span>
          </div>

          <h1 className="text-6xl md:text-8xl font-black text-white mb-6 leading-none">
            Mint Bitcoin
            <br />
            <span className="bitcoin-text-gradient text-glow floating">
              BRC-20 Tokens
            </span>
          </h1>
        </div>
        
        <div className="animate-fade-in" style={{animationDelay: '0.2s'}}>
          <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto font-light leading-relaxed">
            The most advanced BRC-20 minting platform with universal wallet support.
            <span className="block mt-2 text-orange-400">
              Chained PSBTs • Client-side processing • Zero backend required
            </span>
          </p>
        </div>
        
        {/* Enhanced CTA buttons */}
        <div className="animate-fade-in flex flex-col sm:flex-row gap-6 justify-center items-center mb-20" style={{animationDelay: '0.4s'}}>
          <button className="group relative px-10 py-5 bitcoin-gradient text-white font-bold text-lg rounded-2xl hover:opacity-90 transition-all duration-300 glow-effect transform hover:scale-105">
            <span className="relative z-10 flex items-center">
              Start Minting
              <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </span>
          </button>
          <a href="https://whitenode.co/docs" target="_blank" rel="noopener noreferrer" className="px-10 py-5 border-2 border-gray-600 text-white font-semibold text-lg rounded-2xl hover:bg-gray-800 hover:border-orange-500 transition-all duration-300 glass-effect">
            View Documentation
          </a>
        </div>
        
        {/* Enhanced stats cards */}
        <div className="animate-fade-in grid grid-cols-1 md:grid-cols-3 gap-8" style={{animationDelay: '0.6s'}}>
          <div className="group p-8 glass-effect rounded-3xl border border-gray-800 hover:border-orange-500/50 transition-all duration-500 card-hover">
            <div className="text-4xl font-black bitcoin-text-gradient mb-3">6+</div>
            <div className="text-gray-300 font-medium text-lg">Supported Wallets</div>
            <div className="text-gray-500 text-sm mt-2">Unisat, Xverse, OKX & more</div>
          </div>
          <div className="group p-8 glass-effect rounded-3xl border border-gray-800 hover:border-orange-500/50 transition-all duration-500 card-hover">
            <div className="text-4xl font-black bitcoin-text-gradient mb-3">100%</div>
            <div className="text-gray-300 font-medium text-lg">Client-Side</div>
            <div className="text-gray-500 text-sm mt-2">Maximum security & privacy</div>
          </div>
          <div className="group p-8 glass-effect rounded-3xl border border-gray-800 hover:border-orange-500/50 transition-all duration-500 card-hover">
            <div className="text-4xl font-black bitcoin-text-gradient mb-3">0</div>
            <div className="text-gray-300 font-medium text-lg">Backend Required</div>
            <div className="text-gray-500 text-sm mt-2">Pure client-side minting</div>
          </div>
        </div>

        {/* Trust indicators */}
        <div className="animate-fade-in mt-20 flex flex-wrap justify-center items-center gap-8 opacity-60" style={{animationDelay: '0.8s'}}>
          <div className="flex items-center space-x-2 text-gray-400">
            <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
            <span className="text-sm font-medium">Audited Smart Contracts</span>
          </div>
          <div className="flex items-center space-x-2 text-gray-400">
            <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
            </svg>
            <span className="text-sm font-medium">Non-Custodial</span>
          </div>
          <div className="flex items-center space-x-2 text-gray-400">
            <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" clipRule="evenodd" />
            </svg>
            <span className="text-sm font-medium">Open Source</span>
          </div>
        </div>
      </div>
    </section>
  )
}