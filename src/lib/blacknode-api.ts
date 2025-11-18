// REAL Blacknode/Whitenode API Integration avec Proxy Backend
export interface BRC20Token {
  tick: string
  name: string
  max: string
  lim: string
  dec: string
  progress: {
    minted: string
    percent: number
  }
  holders: number
  transactions: number
  inscriptionId: string
  deployTime: string
  deployer: string
  mintPrice: number // in sats
  isActive: boolean
  remainingSupply: string
}

export interface BlacknodeAPIResponse {
  code: number
  msg: string
  data: {
    list: BRC20Token[]
    total: number
  }
}

class BlacknodeAPI {
  
  // Utiliser notre proxy backend pour éviter les problèmes CORS
  async getMintableTokens(page = 1, limit = 50): Promise<BRC20Token[]> {
    console.log('🔍 Récupération des tokens via proxy backend...')
    
    try {
      const response = await fetch(`/api/tokens?page=${page}&limit=${limit}`, {
        method: 'GET',
        headers: {
          'Accept': 'application/json'
        }
      })
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      
      const result = await response.json()
      
      if (result.success && Array.isArray(result.data)) {
        console.log(`✅ ${result.data.length} tokens reçus du proxy`)
        console.log(`📡 Source: ${result.source}`)
        return result.data
      } else {
        console.warn('⚠️ Proxy ne retourne pas de données:', result)
        if (result.solutions) {
          console.log('💡 Solutions suggérées:')
          result.solutions.forEach((solution: string, index: number) => {
            console.log(`   ${index + 1}. ${solution}`)
          })
        }
        return []
      }
    } catch (error) {
      console.error('❌ Erreur du proxy backend:', error)
      return []
    }
  }

  async getTokenDetails(tick: string): Promise<BRC20Token | null> {
    const tokens = await this.getMintableTokens()
    return tokens.find(t => t.tick.toLowerCase() === tick.toLowerCase()) || null
  }

  async getTrendingTokens(): Promise<BRC20Token[]> {
    const tokens = await this.getMintableTokens(1, 100)
    // Trier par activité récente (transactions + holders)
    return tokens.sort((a, b) => (b.transactions + b.holders) - (a.transactions + a.holders)).slice(0, 10)
  }

  async searchTokens(query: string): Promise<BRC20Token[]> {
    const tokens = await this.getMintableTokens(1, 200)
    const lowercaseQuery = query.toLowerCase()
    
    return tokens.filter(token => 
      token.tick.toLowerCase().includes(lowercaseQuery) ||
      token.name.toLowerCase().includes(lowercaseQuery)
    )
  }
}

export const blacknodeAPI = new BlacknodeAPI()

// Utilitaires pour l'affichage
export const formatTokenSupply = (value: string): string => {
  const num = parseInt(value)
  if (num >= 1e12) return (num / 1e12).toFixed(1) + 'T'
  if (num >= 1e9) return (num / 1e9).toFixed(1) + 'B'
  if (num >= 1e6) return (num / 1e6).toFixed(1) + 'M'
  if (num >= 1e3) return (num / 1e3).toFixed(1) + 'K'
  return num.toLocaleString()
}

export const formatMintPrice = (satoshis: number): string => {
  return (satoshis / 100000000).toFixed(8) + ' BTC'
}

export const getTokenRarity = (progress: number) => {
  if (progress >= 95) return { level: 'Ultra Rare', color: 'text-purple-400' }
  if (progress >= 80) return { level: 'Rare', color: 'text-orange-400' }
  if (progress >= 50) return { level: 'Common', color: 'text-blue-400' }
  return { level: 'New', color: 'text-green-400' }
}