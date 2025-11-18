'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'
import { universalSDK, WalletInfo, WalletType, MintConfig } from '@/lib/universal-sdk'

interface WalletContextType {
  walletInfo: WalletInfo | null
  mintConfig: MintConfig | null
  isConnecting: boolean
  error: string | null
  connectWallet: (walletType: WalletType) => Promise<void>
  disconnectWallet: () => Promise<void>
  refreshMintConfig: () => Promise<void>
}

const WalletContext = createContext<WalletContextType | undefined>(undefined)

export function WalletProvider({ children }: { children: React.ReactNode }) {
  const [walletInfo, setWalletInfo] = useState<WalletInfo | null>(null)
  const [mintConfig, setMintConfig] = useState<MintConfig | null>(null)
  const [isConnecting, setIsConnecting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const connectWallet = async (walletType: WalletType) => {
    try {
      setIsConnecting(true)
      setError(null)
      const info = await universalSDK.connectWallet(walletType)
      setWalletInfo(info)
    } catch (err) {
      let errorMessage = 'Failed to connect wallet'
      
      if (err instanceof Error) {
        if (err.message.includes('not found') || err.message.includes('not installed')) {
          errorMessage = `${walletType.charAt(0).toUpperCase() + walletType.slice(1)} wallet is not installed. Please install it first.`
        } else if (err.message.includes('rejected') || err.message.includes('denied')) {
          errorMessage = 'Connection request was rejected. Please try again.'
        } else {
          errorMessage = err.message
        }
      }
      
      setError(errorMessage)
      console.error('Wallet connection error:', err)
    } finally {
      setIsConnecting(false)
    }
  }

  const disconnectWallet = async () => {
    try {
      await universalSDK.disconnectWallet()
      setWalletInfo(null)
      setError(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to disconnect wallet')
    }
  }

  const refreshMintConfig = async () => {
    try {
      const config = await universalSDK.getMintConfig()
      setMintConfig(config)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load mint config')
    }
  }

  useEffect(() => {
    // Load mint configuration on mount
    refreshMintConfig()
  }, [])

  const value = {
    walletInfo,
    mintConfig,
    isConnecting,
    error,
    connectWallet,
    disconnectWallet,
    refreshMintConfig
  }

  return <WalletContext.Provider value={value}>{children}</WalletContext.Provider>
}

export function useWallet() {
  const context = useContext(WalletContext)
  if (context === undefined) {
    throw new Error('useWallet must be used within a WalletProvider')
  }
  return context
}