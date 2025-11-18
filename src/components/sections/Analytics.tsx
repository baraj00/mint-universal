export function Analytics() {
  return (
    <section id="analytics" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
            Live Analytics
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Suivez en temps réel les statistiques du protocole Universal BRC-20 et les tokens mintables.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div className="glass-effect border border-white/10 rounded-3xl p-8 text-center">
            <div className="text-3xl font-black bitcoin-text-gradient mb-2">33+</div>
            <div className="text-gray-300 font-medium mb-1">Tokens Mintables</div>
            <div className="text-sm text-gray-500">Actuellement disponibles</div>
          </div>

          <div className="glass-effect border border-white/10 rounded-3xl p-8 text-center">
            <div className="text-3xl font-black bitcoin-text-gradient mb-2">42M+</div>
            <div className="text-gray-300 font-medium mb-1">Total Supply</div>
            <div className="text-sm text-gray-500">Tokens déployés</div>
          </div>

          <div className="glass-effect border border-white/10 rounded-3xl p-8 text-center">
            <div className="text-3xl font-black bitcoin-text-gradient mb-2">100+</div>
            <div className="text-gray-300 font-medium mb-1">Holders</div>
            <div className="text-sm text-gray-500">Détenteurs actifs</div>
          </div>
        </div>

        <div className="glass-effect border border-white/10 rounded-3xl p-8">
          <h3 className="text-2xl font-bold text-white mb-6">🔥 Tokens Populaires</h3>
          
          <div className="space-y-4">
            {[
              { name: "DOGE", progress: 71, holders: 26, category: "Meme" },
              { name: "TEST_OPI", progress: 96, holders: 2, category: "Test" },
              { name: "LAMBO", progress: 19, holders: 12, category: "Lifestyle" },
              { name: "BTC人生", progress: 7, holders: 6, category: "Culture" },
              { name: "WEN", progress: 4, holders: 1, category: "Community" }
            ].map((token, index) => (
              <div key={index} className="flex items-center justify-between p-4 glass-effect rounded-xl border border-white/5">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bitcoin-gradient rounded-xl flex items-center justify-center">
                    <span className="text-white font-bold text-sm">{token.name.substring(0, 2)}</span>
                  </div>
                  <div>
                    <div className="text-white font-semibold">{token.name}</div>
                    <div className="text-gray-400 text-sm">{token.category}</div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-6">
                  <div className="text-right">
                    <div className="text-white font-semibold">{token.progress}%</div>
                    <div className="text-gray-400 text-sm">Minté</div>
                  </div>
                  <div className="text-right">
                    <div className="text-orange-400 font-semibold">{token.holders}</div>
                    <div className="text-gray-400 text-sm">Holders</div>
                  </div>
                  <div className="w-24 h-2 bg-gray-700 rounded-full overflow-hidden">
                    <div 
                      className="h-full bitcoin-gradient rounded-full transition-all duration-300"
                      style={{ width: `${token.progress}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <a 
              href="https://whitenode.co" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center px-6 py-3 bitcoin-gradient text-white rounded-xl hover:opacity-90 transition-opacity"
            >
              Voir plus sur Whitenode
              <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}