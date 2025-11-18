'use client'

import { useState, useEffect } from 'react'
import { useWallet } from '@/components/providers/WalletProvider'
import { TokenSelector } from '@/components/sections/TokenSelector'
import { universalSDK, getAvailableWallets, WalletType } from '@/lib/universal-sdk'
import { BRC20Token } from '@/lib/blacknode-api'

export function MintSection() {
  const { walletInfo, mintConfig, connectWallet, isConnecting } = useWallet()
  const [showTokenSelector, setShowTokenSelector] = useState(false)
  const [selectedToken, setSelectedToken] = useState<BRC20Token | null>(null)
  const [mintAmount, setMintAmount] = useState(1)
  const [isMinting, setIsMinting] = useState(false)
  const [mintResult, setMintResult] = useState<string | null>(null)
  const [showWalletModal, setShowWalletModal] = useState(false)
  const [availableWallets, setAvailableWallets] = useState<any[]>([])

  useEffect(() => {
    // Check wallet availability on component mount
    setAvailableWallets(getAvailableWallets())
  }, [showWalletModal])

  // Handle token selection
  const handleTokenSelect = (token: BRC20Token) => {
    setSelectedToken(token)
    setMintAmount(Math.min(parseInt(token.lim), 1000))
    setShowTokenSelector(false)
  }

  const handleMint = async () => {
    if (!walletInfo || !selectedToken) return

    try {
      setIsMinting(true)
      setMintResult(null)
      
      const result = await universalSDK.mint(mintAmount)
      
      if (result.success) {
        setMintResult(`Success! Minted ${result.tokensMinted} ${selectedToken.tick.toUpperCase()} tokens. TX: ${result.txId}`)
      } else {
        setMintResult(`Error: ${result.error}`)
      }
    } catch (error) {
      setMintResult(`Error: ${error instanceof Error ? error.message : 'Unknown error'}`)
    } finally {
      setIsMinting(false)
    }
  }

  const handleWalletConnect = async (walletType: WalletType) => {
    try {
      await connectWallet(walletType)
      setShowWalletModal(false)
    } catch (error) {
      console.error('Failed to connect wallet:', error)
    }
  }

  const calculateMintCost = () => {
    if (!selectedToken) return 0
    return selectedToken.mintPrice * mintAmount
  }

  const formatBTC = (satoshis: number) => {
    return (satoshis / 100000000).toFixed(8) + ' BTC'
  }

  return (
    <section id="mint" className="py-24 px-4 relative">
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-32 h-32 rounded-full bg-orange-500/5 blur-2xl"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 rounded-full bg-yellow-500/5 blur-2xl"></div>
      </div>

      <div className="relative max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-black text-white mb-6 bitcoin-text-gradient">
            Start Minting
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Connect your Bitcoin wallet and mint BRC-20 tokens in seconds
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Token Selection */}
          <div className="glass-effect border border-white/10 rounded-3xl p-8">
            <h3 className="text-2xl font-bold text-white mb-6">Select Token</h3>
            
            <div className="mb-6">
              <button
                onClick={() => setShowTokenSelector(true)}
                className="w-full p-4 glass-effect border border-white/20 rounded-2xl hover:border-orange-500/50 transition-all duration-300"
              >
                {selectedToken ? (
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bitcoin-gradient rounded-xl flex items-center justify-center">
                        <span className="text-white font-bold text-sm">
                          {selectedToken.tick.toUpperCase()}
                        </span>
                      </div>
                      <div className="text-left">
                        <h4 className="font-bold text-white">
                          ${selectedToken.tick.toUpperCase()}
                        </h4>
                        <p className="text-gray-400 text-sm">{selectedToken.name}</p>
                      </div>
                    </div>
                    <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                ) : (
                  <div className="flex items-center justify-center space-x-3 text-gray-400">
                    <span>Select a token to mint</span>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                )}
              </button>
            </div>

            {selectedToken && (
              <div className="glass-effect border border-white/10 rounded-2xl p-6 mb-6">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-400">Max per mint:</span>
                    <div className="text-white font-semibold">{parseInt(selectedToken.lim).toLocaleString()}</div>
                  </div>
                  <div>
                    <span className="text-gray-400">Progress:</span>
                    <div className="text-white font-semibold">{selectedToken.progress.percent.toFixed(1)}%</div>
                  </div>
                  <div>
                    <span className="text-gray-400">Price per token:</span>
                    <div className="text-white font-semibold">{formatBTC(selectedToken.mintPrice)}</div>
                  </div>
                  <div>
                    <span className="text-gray-400">Remaining:</span>
                    <div className="text-white font-semibold">{parseInt(selectedToken.remainingSupply).toLocaleString()}</div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Mint Interface */}
          <div className="glass-effect border border-white/10 rounded-3xl p-8 shadow-2xl">
            <h3 className="text-2xl font-bold text-white mb-6">Mint Configuration</h3>
            
            {selectedToken ? (
              <div className="space-y-6">
                {!walletInfo ? (
                  <div className="space-y-6">
                    <h3 className="text-xl font-semibold text-white mb-4">Connect Your Wallet</h3>
                    <button
                      onClick={() => setShowWalletModal(true)}
                      disabled={isConnecting}
                      className="w-full py-4 bitcoin-gradient text-white font-bold rounded-2xl hover:shadow-lg transition-all duration-300 disabled:opacity-50"
                    >
                      {isConnecting ? 'Connecting...' : 'Connect Wallet'}
                    </button>
                  </div>
                ) : (
                  <div className="space-y-6">
                    <div className="flex items-center justify-between p-4 glass-effect border border-white/10 rounded-xl">
                      <span className="text-gray-300">Connected:</span>
                      <span className="text-white font-medium">
                        {walletInfo.address.slice(0, 6)}...{walletInfo.address.slice(-4)}
                      </span>
                    </div>

                    <div>
                      <label className="block text-gray-300 text-sm font-medium mb-2">
                        Amount to mint (max: {parseInt(selectedToken.lim).toLocaleString()})
                      </label>
                      <input
                        type="number"
                        value={mintAmount}
                        onChange={(e) => setMintAmount(Math.min(Number(e.target.value), parseInt(selectedToken.lim)))}
                        className="w-full px-4 py-3 glass-effect border border-white/20 text-white rounded-2xl focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-300"
                        min="1"
                        max={parseInt(selectedToken.lim)}
                        disabled={isMinting}
                      />
                    </div>

                    <div className="glass-effect border border-white/10 rounded-2xl p-4">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-gray-400">Total cost:</span>
                        <span className="text-white font-bold">{formatBTC(calculateMintCost())}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-400">Network fee:</span>
                        <span className="text-white">~0.0005 BTC</span>
                      </div>
                    </div>

                    <button
                      onClick={handleMint}
                      disabled={isMinting || !selectedToken}
                      className="w-full py-4 bitcoin-gradient text-white font-bold rounded-2xl hover:shadow-lg transition-all duration-300 disabled:opacity-50"
                    >
                      {isMinting ? (
                        <div className="flex items-center justify-center space-x-2">
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          <span>Minting...</span>
                        </div>
                      ) : (
                        `Mint ${mintAmount.toLocaleString()} ${selectedToken.tick.toUpperCase()}`
                      )}
                    </button>

                    {mintResult && (
                      <div className={`p-4 rounded-xl ${
                        mintResult.includes('Success') 
                          ? 'bg-green-500/20 border border-green-500/30 text-green-300'
                          : 'bg-red-500/20 border border-red-500/30 text-red-300'
                      }`}>
                        {mintResult}
                      </div>
                    )}
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="text-4xl mb-4">🪙</div>
                <p className="text-gray-400">
                  Select a token above to start minting
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Token Selector Modal */}
      {showTokenSelector && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="w-full max-w-4xl max-h-[90vh] overflow-hidden">
            <div className="glass-effect border border-white/10 rounded-3xl">
              <div className="flex justify-between items-center p-6 border-b border-white/10">
                <h3 className="text-2xl font-bold text-white">Select Token</h3>
                <button
                  onClick={() => setShowTokenSelector(false)}
                  className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                >
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              <div className="p-6 overflow-y-auto" style={{ maxHeight: 'calc(90vh - 120px)' }}>
                <TokenSelector 
                  onTokenSelect={handleTokenSelect}
                  selectedToken={selectedToken}
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Wallet Selection Modal */}
      {showWalletModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-gray-900 rounded-3xl p-8 max-w-md w-full border border-gray-700">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-white">Choose Wallet</h3>
              <button
                onClick={() => setShowWalletModal(false)}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="space-y-3">
              {availableWallets.length > 0 ? (
                availableWallets.map((wallet) => (
                  <button
                    key={wallet.type}
                    onClick={() => handleWalletConnect(wallet.type)}
                    disabled={isConnecting}
                    className="w-full p-4 flex items-center space-x-3 bg-gray-800 hover:bg-gray-700 rounded-xl transition-colors border border-gray-600 hover:border-orange-500 disabled:opacity-50"
                  >
                    <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center">
                      <span className="text-white font-bold text-sm">W</span>
                    </div>
                    <div className="text-left">
                      <div className="text-white font-medium">{wallet.name}</div>
                      <div className="text-gray-400 text-sm">Click to connect</div>
                    </div>
                  </button>
                ))
              ) : (
                <div className="text-center py-8">
                  <div className="text-4xl mb-4">⚠️</div>
                  <h3 className="text-lg font-semibold text-white mb-2">No Bitcoin Wallets Found</h3>
                  <p className="text-gray-400 text-sm mb-4">
                    Please install a supported Bitcoin wallet extension
                  </p>
                  <div className="space-y-2 text-left">
                    <p className="text-sm text-gray-300">Supported wallets:</p>
                    <ul className="text-xs text-gray-400 space-y-1">
                      <li>• UniSat Wallet</li>
                      <li>• Xverse Wallet</li>
                      <li>• OKX Wallet</li>
                      <li>• Phantom Wallet</li>
                      <li>• Magic Eden Wallet</li>
                    </ul>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}