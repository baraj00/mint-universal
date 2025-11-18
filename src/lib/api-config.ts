// Configuration pour switch entre mock et vraies APIs
export const API_CONFIG = {
  USE_REAL_API: true, // Set to false for development/testing
  ENDPOINTS: {
    WHITENODE: 'https://api.whitenode.co',
    BLACKNODE: 'https://api.blacknode.co',
    FALLBACK: [
      'https://whitenode.co/api',
      'https://blacknode.co/api'
    ]
  },
  TIMEOUTS: {
    API_REQUEST: 5000, // 5 seconds
    RETRY_DELAY: 1000  // 1 second
  }
}

// Utility to check if we should use real APIs
export const shouldUseRealAPI = (): boolean => {
  return API_CONFIG.USE_REAL_API && typeof window !== 'undefined'
}

// Rate limiting helper
class RateLimiter {
  private lastCall: number = 0
  private minInterval: number = 1000 // 1 second between calls

  canMakeRequest(): boolean {
    const now = Date.now()
    if (now - this.lastCall >= this.minInterval) {
      this.lastCall = now
      return true
    }
    return false
  }
}

export const apiRateLimiter = new RateLimiter()