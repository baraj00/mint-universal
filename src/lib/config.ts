// Configuration for Blacknode/Whitenode API integration

export const CONFIG = {
  // API Configuration
  USE_REAL_API: false, // Set to true when real APIs are available
  
  // API Endpoints
  ENDPOINTS: {
    BLACKNODE: 'https://api.blacknode.co',
    WHITENODE: 'https://api.whitenode.co',
    BLACKNODE_LISTING: 'https://www.blacknode.co/listing',
    WHITENODE_LISTING: 'https://www.whitenode.co/listing',
    FALLBACK: [
      'https://blacknode.co/api',
      'https://whitenode.co/api'
    ]
  },

  // Request Configuration
  REQUEST: {
    TIMEOUT: 10000, // 10 seconds
    RETRY_ATTEMPTS: 3,
    RETRY_DELAY: 1000, // 1 second
    HEADERS: {
      'Accept': 'application/json',
      'Content-Type': 'application/json',
      'User-Agent': 'Bitcoin-Mint-App/1.0'
    }
  },

  // Data Configuration
  DATA: {
    PAGE_SIZE: 50,
    MAX_TOKENS: 1000,
    CACHE_DURATION: 300000, // 5 minutes in milliseconds
    REFRESH_INTERVAL: 60000, // 1 minute
  },

  // UI Configuration
  UI: {
    ANIMATION_DURATION: 300,
    DEBOUNCE_DELAY: 500, // For search
    ITEMS_PER_PAGE: 20,
    MODAL_Z_INDEX: 50
  },

  // Network Configuration
  NETWORK: {
    BITCOIN_NETWORK: 'mainnet', // or 'testnet'
    DEFAULT_FEE_RATE: 5, // sats/vB
    MIN_CONFIRMATIONS: 1
  }
}

// Environment-based configuration
export const getEnvironmentConfig = () => {
  const isDevelopment = process.env.NODE_ENV === 'development'
  const isProduction = process.env.NODE_ENV === 'production'

  return {
    ...CONFIG,
    USE_REAL_API: isProduction && process.env.NEXT_PUBLIC_USE_REAL_API === 'true',
    LOG_LEVEL: isDevelopment ? 'debug' : 'error',
    ENABLE_CACHE: isProduction,
    MOCK_DELAY: isDevelopment ? 1000 : 0 // Simulate network delay in dev
  }
}

// API Status tracking
export const API_STATUS = {
  BLACKNODE: 'unknown', // 'online', 'offline', 'unknown'
  WHITENODE: 'unknown',
  LAST_CHECK: null as Date | null,
  CHECK_INTERVAL: 300000 // 5 minutes
}

export default CONFIG