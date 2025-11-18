import Image from "next/image"
import Link from "next/link"

export function Documentation() {
  return (
    <section id="documentation" className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
            Documentation
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Tout ce que vous devez savoir sur les tokens BRC-20 Universal Protocol et les OP_RETURN.
          </p>
        </div>

        <div className="space-y-12">
          <div className="glass-effect border border-white/10 rounded-3xl p-8">
            <div className="flex items-start space-x-6">
              <div className="w-16 h-16 bitcoin-gradient rounded-2xl flex items-center justify-center flex-shrink-0">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <div className="flex-grow">
                <h3 className="text-2xl font-bold text-white mb-4">Guide de démarrage</h3>
                <p className="text-gray-300 mb-6">
                  Apprenez les bases du protocole Universal BRC-20 et comment minter vos premiers tokens.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <a 
                    href="https://whitenode.co/docs" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center p-4 glass-effect rounded-xl border border-white/5 hover:border-orange-500/30 transition-colors group"
                  >
                    <div className="w-10 h-10 bitcoin-gradient rounded-lg flex items-center justify-center mr-3">
                      <span className="text-white text-sm">📚</span>
                    </div>
                    <div>
                      <div className="text-white font-semibold group-hover:text-orange-400 transition-colors">Documentation officielle</div>
                      <div className="text-gray-400 text-sm">Whitenode.co</div>
                    </div>
                  </a>

                  <a 
                    href="https://github.com/The-Universal-BRC-20-Extension/Simplicity" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center p-4 glass-effect rounded-xl border border-white/5 hover:border-orange-500/30 transition-colors group"
                  >
                    <div className="w-10 h-10 bitcoin-gradient rounded-lg flex items-center justify-center mr-3">
                      <span className="text-white text-sm">💻</span>
                    </div>
                    <div>
                      <div className="text-white font-semibold group-hover:text-orange-400 transition-colors">Code source</div>
                      <div className="text-gray-400 text-sm">GitHub</div>
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="glass-effect border border-white/10 rounded-3xl p-8">
            <div className="flex items-start space-x-6">
              <div className="w-16 h-16 bitcoin-gradient rounded-2xl flex items-center justify-center flex-shrink-0">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <div className="flex-grow">
                <h3 className="text-2xl font-bold text-white mb-4">Spécifications techniques</h3>
                <p className="text-gray-300 mb-6">
                  Comprenez le fonctionnement technique des tokens OP_RETURN et leur implémentation.
                </p>
                
                <div className="space-y-4">
                  <div className="p-4 bg-gray-800/50 rounded-xl border border-white/5">
                    <h4 className="text-white font-semibold mb-2">🔧 OP_RETURN Structure</h4>
                    <code className="text-orange-400 text-sm">
                      OP_RETURN + &quot;brc&quot; + &quot;mint&quot; + {`{ticker, amount}`}
                    </code>
                  </div>

                  <div className="p-4 bg-gray-800/50 rounded-xl border border-white/5">
                    <h4 className="text-white font-semibold mb-2">⚡ Avantages des OP_RETURN</h4>
                    <ul className="text-gray-300 text-sm space-y-1">
                      <li>• Plus rapide et moins coûteux que l&apos;Ordinals</li>
                      <li>• Compatible avec l&apos;infrastructure Bitcoin existante</li>
                      <li>• Stockage efficace des métadonnées</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="glass-effect border border-white/10 rounded-3xl p-8">
            <div className="flex items-start space-x-6">
              <div className="w-16 h-16 bitcoin-gradient rounded-2xl flex items-center justify-center flex-shrink-0">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <div className="flex-grow">
                <h3 className="text-2xl font-bold text-white mb-4">Outils de développement</h3>
                <p className="text-gray-300 mb-6">
                  Ressources et outils pour intégrer Universal Protocol dans vos applications.
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 glass-effect rounded-xl border border-white/5">
                    <h4 className="text-white font-semibold mb-2">🔗 API Endpoints</h4>
                    <div className="text-gray-400 text-sm space-y-1">
                      <div>GET /api/brc20/tickers</div>
                      <div>GET /api/brc20/balance</div>
                      <div>POST /api/brc20/mint</div>
                    </div>
                  </div>

                  <div className="p-4 glass-effect rounded-xl border border-white/5">
                    <h4 className="text-white font-semibold mb-2">📦 SDKs disponibles</h4>
                    <div className="text-gray-400 text-sm space-y-1">
                      <div>TypeScript / JavaScript</div>
                      <div>Python</div>
                      <div>Rust (bientôt)</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center">
            <p className="text-gray-400 mb-6">
              Besoin d&apos;aide ? Rejoignez notre communauté
            </p>
            <div className="flex justify-center space-x-4">
              <a 
                href="https://discord.gg/universalprotocol" 
                target="_blank" 
                rel="noopener noreferrer"
                className="px-6 py-3 bitcoin-gradient text-white rounded-xl hover:opacity-90 transition-opacity"
              >
                Discord
              </a>
              <a 
                href="https://x.com/Universal_fdn" 
                target="_blank" 
                rel="noopener noreferrer"
                className="px-6 py-3 glass-effect border border-white/10 text-white rounded-xl hover:border-orange-500/30 transition-colors"
              >
                Twitter
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}