'use client'

import { useWallet } from '@/components/providers/WalletProvider'

export function Header() {
  const { walletInfo, connectWallet, disconnectWallet, isConnecting, error } = useWallet()

  return (
    <>
      <header className="fixed top-0 w-full z-50 glass-effect backdrop-blur-xl border-b border-white/5">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
        <div className="flex items-center space-x-3">
          <div className="relative">
            <div className="w-10 h-10 bitcoin-gradient rounded-xl flex items-center justify-center shadow-lg">
              <span className="text-white font-black text-lg">₿</span>
            </div>
            <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-400 rounded-full pulse-glow"></div>
          </div>
          <div>
            <h1 className="text-xl font-black text-white">Bitcoin Mint</h1>
            <p className="text-xs text-gray-400">BRC-20 Platform</p>
          </div>
        </div>
        
        <div className="hidden md:flex items-center space-x-8">
          <a href="#mint" className="text-gray-300 hover:text-orange-400 transition-colors font-medium relative group">
            Mint
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-orange-400 transition-all group-hover:w-full"></span>
          </a>
          <a href="#features" className="text-gray-300 hover:text-orange-400 transition-colors font-medium relative group">
            Features
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-orange-400 transition-all group-hover:w-full"></span>
          </a>
          <a href="/docs" className="text-gray-300 hover:text-orange-400 transition-colors font-medium relative group">
            Docs
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-orange-400 transition-all group-hover:w-full"></span>
          </a>
          <a href="https://whitenode.co/docs" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-orange-400 transition-colors font-medium relative group">
            API
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-orange-400 transition-all group-hover:w-full"></span>
          </a>
          <a href="#analytics" className="text-gray-300 hover:text-orange-400 transition-colors font-medium relative group">
            Analytics
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-orange-400 transition-all group-hover:w-full"></span>
          </a>
        </div>
        
        <div className="flex items-center space-x-4">
          {walletInfo ? (
            <div className="flex items-center space-x-4">
              <div className="glass-effect px-4 py-2 rounded-xl border border-white/10">
                <div className="text-right text-sm">
                  <div className="text-white font-semibold">
                    {`${walletInfo.address.slice(0, 6)}...${walletInfo.address.slice(-4)}`}
                  </div>
                  <div className="text-orange-400 text-xs">
                    {walletInfo.balance.toFixed(5)} BTC
                  </div>
                </div>
              </div>
              <button
                onClick={disconnectWallet}
                className="px-4 py-2 bg-red-600/20 border border-red-600/30 text-red-400 rounded-xl hover:bg-red-600/30 transition-all duration-300 font-medium"
              >
                Disconnect
              </button>
            </div>
          ) : (
            <button
              onClick={() => connectWallet('unisat')}
              disabled={isConnecting}
              className="relative group px-6 py-3 bitcoin-gradient text-white rounded-xl hover:opacity-90 transition-all duration-300 disabled:opacity-50 font-semibold glow-effect"
            >
              <span className="relative z-10 flex items-center">
                {isConnecting ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent mr-2"></div>
                    Connecting...
                  </>
                ) : (
                  <>
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                    Connect Wallet
                  </>
                )}
              </span>
            </button>
          )}
        </div>
      </div>
    </header>

    {/* Error notification */}
    {error && (
      <div className="fixed top-20 right-4 z-50 max-w-md animate-slide-up">
        <div className="bg-red-900/90 border border-red-500/50 backdrop-blur-sm rounded-xl p-4 shadow-xl">
          <div className="flex items-start space-x-3">
            <svg className="w-5 h-5 text-red-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <div className="flex-1">
              <p className="text-red-100 text-sm font-medium">{error}</p>
            </div>
          </div>
        </div>
      </div>
    )}
    </>
  )
}