# Bitcoin BRC-20 Mint Page with Blacknode Integration

Un template Next.js TypeScript moderne pour créer des pages de mint de tokens BRC-20 avec intégration complète de Blacknode/Whitenode pour découvrir tous les tokens disponibles au mint.

## 🌟 Nouvelles Fonctionnalités

### Intégration Blacknode/Whitenode
- **Découverte automatique de tokens** : Intègre les APIs de Blacknode et Whitenode pour lister tous les tokens BRC-20 disponibles au mint
- **Sélection de tokens en temps réel** : Interface moderne permettant de parcourir, rechercher et sélectionner parmi tous les tokens disponibles
- **Données de tokens actualisées** : Progress, rareté, prix de mint, supply restante, etc.

### Interface Utilisateur Améliorée
- **TokenSelector Component** : Modal interactif avec onglets (Trending, All Tokens, Search)
- **Recherche en temps réel** : Recherche instantanée par nom ou ticker de token
- **Affichage des métriques** : Progress bars, niveaux de rareté, prix en BTC
- **UI/UX Premium** : Effets glass, animations, gradients Bitcoin

## 🚀 Fonctionnalités Principales

### Connectivité Wallet Multi-Plateformes
- ✅ **UniSat Wallet** - Wallet Bitcoin natif
- ✅ **Xverse Wallet** - Wallet multi-assets
- ✅ **OKX Wallet** - Exchange wallet
- ✅ **Phantom Wallet** - Multi-blockchain wallet  
- ✅ **Magic Eden Wallet** - NFT marketplace wallet

### Interface Moderne
- **Design Glass Effect** avec effets de flou et transparence
- **Animations fluides** avec transitions CSS avancées
- **Responsive Design** optimisé mobile et desktop
- **Gradients Bitcoin** avec couleurs orange/or authentiques
- **Typographie Inter** pour une lisibilité parfaite

### Architecture Technique
- **Next.js 15.5.6** avec App Router et TypeScript
- **Tailwind CSS** pour le styling moderne
- **React Context** pour la gestion d'état des wallets
- **API Integration** avec Blacknode/Whitenode
- **Error Handling** robuste avec notifications

## 📁 Structure du Projet

```
src/
├── app/                      # Next.js App Router
│   ├── page.tsx             # Page principale
│   ├── layout.tsx           # Layout global
│   └── globals.css          # Styles globaux + animations
├── components/
│   ├── sections/
│   │   ├── Header.tsx       # Header avec navigation
│   │   ├── Hero.tsx         # Section hero avec animations
│   │   ├── MintSection.tsx  # Interface de mint principal
│   │   ├── TokenSelector.tsx # Sélecteur de tokens Blacknode
│   │   ├── Features.tsx     # Section fonctionnalités
│   │   └── Footer.tsx       # Footer avec liens
│   ├── providers/
│   │   └── WalletProvider.tsx # Context pour wallets
│   └── ui/
│       └── WalletModal.tsx  # Modal de connexion wallet
└── lib/
    ├── universal-sdk.ts     # SDK unifié pour wallets
    └── blacknode-api.ts     # Integration API Blacknode/Whitenode
```

## 🔧 Configuration Blacknode

### Endpoints API
```typescript
const API_ENDPOINTS = {
  blacknode: 'https://api.blacknode.co',
  whitenode: 'https://api.whitenode.co',
  fallback: [
    'https://blacknode.co/api',
    'https://whitenode.co/api'
  ]
}
```

### Interface Token BRC-20
```typescript
interface BRC20Token {
  tick: string              // Symbole (ex: "ordi", "sats")
  name: string             // Nom complet
  max: string              // Supply maximum
  lim: string              // Maximum par mint
  progress: {
    minted: string         // Quantité mintée
    percent: number        // Pourcentage de completion
  }
  mintPrice: number        // Prix en satoshis
  remainingSupply: string  // Supply restante
  holders: number          // Nombre de holders
  transactions: number     // Nombre de transactions
}
```

## 🎯 Utilisation

### 1. Sélection de Token
- Cliquez sur "Select a token to mint"
- Parcourez les onglets : **Trending**, **All Tokens**, **Search**
- Utilisez la recherche pour trouver un token spécifique
- Sélectionnez le token désiré

### 2. Configuration du Mint
- **Amount** : Choisissez la quantité (max par mint affiché)
- **Cost Calculator** : Coût total automatiquement calculé
- **Network Fee** : Frais de réseau estimés

### 3. Connexion Wallet
- Support automatique des wallets installés
- Guidance d'installation si aucun wallet détecté
- Connexion sécurisée avec gestion d'erreurs

### 4. Mint Process
- Préparation de transaction PSBT
- Signature avec le wallet connecté
- Broadcast sur le réseau Bitcoin
- Confirmation et suivi de transaction

## 📊 Données en Temps Réel

### Sources de Données
- **Blacknode.co** : Listing principal des tokens BRC-20
- **Whitenode.co** : Source de données alternative
- **APIs Fallback** : Redondance pour la fiabilité

### Métriques Affichées
- **Progress** : Pourcentage de mint complété avec barre de progression
- **Rarity Levels** : 
  - 🟢 **New** (0-50%) 
  - 🔵 **Common** (50-80%)
  - 🟠 **Rare** (80-95%)
  - 🟣 **Ultra Rare** (95%+)
- **Pricing** : Prix par token en BTC avec conversion automatique
- **Supply Info** : Restant à minter, maximum par transaction

## 🛠️ Développement

### Installation
```bash
cd mintUNI
npm install
```

### Développement
```bash
npm run dev
# Server: http://localhost:3000
```

### Build Production
```bash
npm run build
npm start
```

### Intégration API
Pour connecter aux vraies APIs de Blacknode/Whitenode :

1. **Vérifier les endpoints** dans `src/lib/blacknode-api.ts`
2. **Tester les réponses** avec les interfaces TypeScript
3. **Configurer l'authentification** si nécessaire
4. **Gérer les rate limits** et la mise en cache

## 🚀 Prochaines Étapes

### Intégration SDK Zythop
- Remplacer les fonctions mock par les vraies APIs Universal/Blacknode SDK
- Intégrer la signature PSBT réelle
- Connecter au réseau Bitcoin mainnet

### Fonctionnalités Avancées
- **Historique de transactions** personnalisé
- **Portfolio tracking** avec valorisation
- **Alertes de nouveaux tokens** disponibles
- **Analytics avancées** de performance

### Optimisations
- **Mise en cache** des données de tokens
- **WebSockets** pour les updates temps réel
- **Progressive Web App** (PWA)
- **Tests automatisés** avec Jest/Cypress

---

## 📞 Support

Pour questions techniques ou intégration SDK :
- Documentation Zythop Universal SDK
- APIs Blacknode/Whitenode
- Community Discord/Telegram

**Status** : ✅ Prêt pour intégration SDK de production