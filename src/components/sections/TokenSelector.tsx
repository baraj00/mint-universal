'use client'

import { useState, useEffect } from 'react'
import { blacknodeAPI, BRC20Token } from '@/lib/blacknode-api'

// Utility functions for token display
const formatTokenSupply = (value: string): string => {
  const num = parseInt(value)
  if (num >= 1e12) return (num / 1e12).toFixed(1) + 'T'
  if (num >= 1e9) return (num / 1e9).toFixed(1) + 'B'
  if (num >= 1e6) return (num / 1e6).toFixed(1) + 'M'
  if (num >= 1e3) return (num / 1e3).toFixed(1) + 'K'
  return num.toLocaleString()
}

const formatMintPrice = (satoshis: number): string => {
  return (satoshis / 100000000).toFixed(8) + ' BTC'
}

const getTokenRarity = (progress: number) => {
  if (progress >= 95) return { level: 'Ultra Rare', color: 'text-purple-400' }
  if (progress >= 80) return { level: 'Rare', color: 'text-orange-400' }
  if (progress >= 50) return { level: 'Common', color: 'text-blue-400' }
  return { level: 'New', color: 'text-green-400' }
}

interface TokenSelectorProps {
  onTokenSelect: (token: BRC20Token) => void
  selectedToken: BRC20Token | null
}

export function TokenSelector({ onTokenSelect, selectedToken }: TokenSelectorProps) {
  const [tokens, setTokens] = useState<BRC20Token[]>([])
  const [trendingTokens, setTrendingTokens] = useState<BRC20Token[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string>('')
  const [searchQuery, setSearchQuery] = useState('')
  const [activeTab, setActiveTab] = useState<'all' | 'trending' | 'search'>('trending')
  const [searchResults, setSearchResults] = useState<BRC20Token[]>([])

  useEffect(() => {
    loadTokens()
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  const loadTokens = async () => {
    setLoading(true)
    setError('')
    try {
      const [allTokens, trending] = await Promise.all([
        blacknodeAPI.getMintableTokens(1, 100),
        blacknodeAPI.getTrendingTokens()
      ])
      
      setTokens(allTokens)
      setTrendingTokens(trending)
      
      // Auto-select first trending token if none selected
      if (!selectedToken && trending.length > 0) {
        onTokenSelect(trending[0])
      }
    } catch (error) {
      console.error('Error loading OP_RETURN tokens:', error)
      setError('Indexers Simplicity Universal Protocol non disponibles')
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = async (query: string) => {
    setSearchQuery(query)
    if (query.trim().length < 2) {
      setSearchResults([])
      return
    }

    try {
      const results = await blacknodeAPI.searchTokens(query)
      setSearchResults(results)
      setActiveTab('search')
    } catch (error) {
      console.error('Error searching tokens:', error)
    }
  }

  const getDisplayTokens = () => {
    switch (activeTab) {
      case 'trending':
        return trendingTokens
      case 'search':
        return searchResults
      default:
        return tokens
    }
  }

  if (loading) {
    return (
      <div className="glass-effect border border-white/10 rounded-3xl p-8">
        <div className="animate-pulse space-y-6">
          <div className="h-8 bg-gray-700 rounded-lg w-1/3"></div>
          <div className="space-y-4">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="flex items-center space-x-4">
                <div className="h-12 w-12 bg-gray-700 rounded-xl"></div>
                <div className="flex-1 space-y-2">
                  <div className="h-4 bg-gray-700 rounded w-1/4"></div>
                  <div className="h-3 bg-gray-700 rounded w-1/2"></div>
                </div>
                <div className="h-6 bg-gray-700 rounded w-16"></div>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-4 text-center">
          <p className="text-blue-400 text-sm">🔍 Recherche des tokens OP_RETURN via indexers Simplicity...</p>
        </div>
      </div>
    )
  }

  // Affichage d'erreur spécifique pour les indexers OP_RETURN
  if (error) {
    return (
      <div className="glass-effect border border-white/10 rounded-3xl p-8">
        <div className="bg-red-900/20 border border-red-500 rounded-lg p-6">
          <h3 className="text-red-400 font-bold text-xl mb-3">🚫 Indexers OP_RETURN non disponibles</h3>
          <p className="text-gray-300 mb-4">
            Les indexers Simplicity Universal Protocol (OP_RETURN) ne sont pas accessibles actuellement.
          </p>
          
          <div className="bg-gray-900/50 rounded-lg p-4 mb-4">
            <h4 className="text-yellow-400 font-semibold mb-3">📋 Solutions pour accéder aux vrais tokens OP_RETURN :</h4>
            <ul className="text-gray-300 space-y-2">
              <li className="flex items-start">
                <span className="text-green-400 mr-2">•</span>
                <div>
                  <strong>Déployer un indexer Simplicity local</strong><br/>
                  <span className="text-sm text-gray-400">Voir le fichier SIMPLICITY_SETUP.md pour les instructions détaillées</span>
                </div>
              </li>
              <li className="flex items-start">
                <span className="text-blue-400 mr-2">•</span>
                <div>
                  <strong>Attendre des indexers publics</strong><br/>
                  <span className="text-sm text-gray-400">L&apos;équipe Universal Protocol déploie des instances publiques</span>
                </div>
              </li>
              <li className="flex items-start">
                <span className="text-purple-400 mr-2">•</span>
                <div>
                  <strong>Contact direct</strong><br/>
                  <span className="text-sm text-gray-400">Équipe Universal Protocol sur GitHub pour le statut des APIs</span>
                </div>
              </li>
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-4 text-xs">
            <div className="bg-gray-800/50 rounded p-3">
              <p className="text-gray-400 font-medium">📂 Repository</p>
              <a href="https://github.com/The-Universal-BRC-20-Extension/Simplicity" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300 transition-colors">
                github.com/The-Universal-BRC-20-Extension/Simplicity
              </a>
            </div>
            <div className="bg-gray-800/50 rounded p-3">
              <p className="text-gray-400 font-medium">📖 Documentation</p>
              <a href="https://whitenode.co/docs" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300 transition-colors">
                whitenode.co/docs
              </a>
            </div>
          </div>

          <button 
            onClick={() => loadTokens()}
            className="mt-4 w-full bitcoin-gradient text-white px-4 py-3 rounded-xl font-medium hover:opacity-90 transition-opacity"
          >
            🔄 Réessayer la connexion aux indexers
          </button>
        </div>
      </div>
    )
  }

  // Si pas de tokens mais pas d'erreur (indexer connecté mais vide)
  if (tokens.length === 0 && trendingTokens.length === 0) {
    return (
      <div className="glass-effect border border-white/10 rounded-3xl p-8">
        <div className="bg-yellow-900/20 border border-yellow-500 rounded-lg p-6">
          <h3 className="text-yellow-400 font-bold text-xl mb-3">⏳ Aucun token OP_RETURN mintable</h3>
          <p className="text-gray-300 mb-4">
            L&apos;indexer Simplicity est connecté mais aucun token Universal Protocol n&apos;est actuellement mintable.
          </p>
          <button 
            onClick={() => loadTokens()}
            className="bitcoin-gradient text-white px-4 py-2 rounded-xl font-medium hover:opacity-90 transition-opacity"
          >
            🔄 Actualiser
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="glass-effect border border-white/10 rounded-3xl p-8">
      <div className="mb-8">
        <h3 className="text-2xl font-bold text-white mb-4">Select BRC-20 Token to Mint</h3>
        
        {/* Search bar */}
        <div className="relative mb-6">
          <input
            type="text"
            placeholder="Search tokens (tick, name)..."
            value={searchQuery}
            onChange={(e) => handleSearch(e.target.value)}
            className="w-full px-4 py-3 pl-12 glass-effect border border-white/20 text-white rounded-2xl focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-300"
          />
          <svg className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>

        {/* Tabs */}
        <div className="flex space-x-2 mb-6">
          {[
            { id: 'trending' as const, label: 'Trending', count: trendingTokens.length },
            { id: 'all' as const, label: 'All Tokens', count: tokens.length },
            { id: 'search' as const, label: 'Search Results', count: searchResults.length }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-xl font-medium transition-all duration-300 ${
                activeTab === tab.id
                  ? 'bitcoin-gradient text-white shadow-lg'
                  : 'glass-effect border border-white/20 text-gray-300 hover:border-orange-500/50'
              }`}
            >
              {tab.label} {tab.count > 0 && (
                <span className="ml-2 px-2 py-1 bg-white/20 rounded-full text-xs">
                  {tab.count}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Token list */}
      <div className="space-y-3 max-h-96 overflow-y-auto">
        {getDisplayTokens().map((token) => {
          const rarity = getTokenRarity(token.progress.percent)
          const isSelected = selectedToken?.tick === token.tick
          
          return (
            <button
              key={token.tick}
              onClick={() => onTokenSelect(token)}
              className={`w-full p-4 text-left glass-effect border rounded-2xl transition-all duration-300 hover:border-orange-500/50 ${
                isSelected 
                  ? 'border-orange-500 bg-orange-500/10' 
                  : 'border-white/10'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  {/* Token icon */}
                  <div className="w-12 h-12 bitcoin-gradient rounded-xl flex items-center justify-center">
                    <span className="text-white font-bold text-sm">
                      {token.tick.toUpperCase()}
                    </span>
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <h4 className="font-bold text-white text-lg">
                        ${token.tick.toUpperCase()}
                      </h4>
                      <span className={`text-xs px-2 py-1 rounded-full bg-gray-800 ${rarity.color}`}>
                        {rarity.level}
                      </span>
                      {isSelected && (
                        <span className="text-xs px-2 py-1 rounded-full bg-orange-500/20 text-orange-400">
                          Selected
                        </span>
                      )}
                    </div>
                    <p className="text-gray-400 text-sm mb-2">{token.name}</p>
                    
                    {/* Progress bar */}
                    <div className="flex items-center space-x-4">
                      <div className="flex-1">
                        <div className="flex justify-between text-xs text-gray-400 mb-1">
                          <span>Progress</span>
                          <span>{token.progress.percent.toFixed(1)}%</span>
                        </div>
                        <div className="w-full bg-gray-700 rounded-full h-2">
                          <div 
                            className="bitcoin-gradient h-2 rounded-full transition-all duration-500"
                            style={{ width: `${Math.min(token.progress.percent, 100)}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="text-right">
                  <div className="text-white font-semibold mb-1">
                    {formatMintPrice(token.mintPrice)}
                  </div>
                  <div className="text-gray-400 text-sm">
                    Max: {formatTokenSupply(token.lim)}
                  </div>
                  <div className="text-gray-500 text-xs">
                    Remaining: {formatTokenSupply(token.remainingSupply)}
                  </div>
                </div>
              </div>
            </button>
          )
        })}
      </div>

      {getDisplayTokens().length === 0 && !loading && (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">🔍</div>
          <h3 className="text-xl font-semibold text-white mb-2">
            {activeTab === 'search' ? 'No tokens found' : 'No tokens available'}
          </h3>
          <p className="text-gray-400">
            {activeTab === 'search' 
              ? 'Try a different search term' 
              : 'All tokens are fully minted or not available'}
          </p>
        </div>
      )}

      {/* Refresh button */}
      <div className="mt-6 flex justify-center">
        <button
          onClick={loadTokens}
          className="px-6 py-3 glass-effect border border-white/20 text-white rounded-xl hover:border-orange-500/50 transition-all duration-300 flex items-center space-x-2"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          <span>Refresh Tokens</span>
        </button>
      </div>
    </div>
  )
}