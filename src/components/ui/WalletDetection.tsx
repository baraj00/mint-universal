'use client'

import { useState, useEffect } from 'react'
import { getAvailableWallets } from '@/lib/universal-sdk'

export function WalletDetection() {
  const [wallets, setWallets] = useState<any[]>([])
  const [showInstallPrompt, setShowInstallPrompt] = useState(false)

  useEffect(() => {
    const checkWallets = () => {
      const availableWallets = getAvailableWallets()
      setWallets(availableWallets)
      
      // Show install prompt if no wallets are installed
      const hasInstalledWallet = availableWallets.some(w => w.isInstalled)
      setShowInstallPrompt(!hasInstalledWallet)
    }

    checkWallets()
    
    // Recheck periodically in case user installs a wallet
    const interval = setInterval(checkWallets, 3000)
    return () => clearInterval(interval)
  }, [])

  if (!showInstallPrompt) return null

  return (
    <div className="fixed bottom-4 right-4 z-50 max-w-sm animate-slide-up">
      <div className="glass-effect border border-orange-500/30 rounded-2xl p-6 shadow-xl">
        <div className="flex items-start space-x-3">
          <div className="w-10 h-10 bitcoin-gradient rounded-xl flex items-center justify-center flex-shrink-0">
            <span className="text-white font-bold">₿</span>
          </div>
          <div className="flex-1">
            <h3 className="text-white font-semibold mb-2">Bitcoin Wallet Needed</h3>
            <p className="text-gray-300 text-sm mb-4">
              Install a Bitcoin wallet to start minting BRC-20 tokens.
            </p>
            <div className="flex space-x-2">
              <button
                onClick={() => window.open('https://unisat.io/download', '_blank')}
                className="px-3 py-2 bitcoin-gradient text-white text-xs rounded-lg hover:opacity-90 transition-opacity"
              >
                Get Unisat
              </button>
              <button
                onClick={() => setShowInstallPrompt(false)}
                className="px-3 py-2 glass-effect border border-white/20 text-gray-300 text-xs rounded-lg hover:border-orange-500/50 transition-all duration-300"
              >
                Later
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}