# Bitcoin BRC-20 Mint Page Template

Un template Next.js moderne pour créer des pages de mint de tokens Bitcoin BRC-20 avec support universel des wallets.

## 🚀 Fonctionnalités

- **Support Multi-Wallets** : Compatible avec Unisat, Xverse, OKX, Phantom, Magic Eden et plus
- **Mock SDK Layer** : Couche d'abstraction prête pour l'intégration du SDK Universal/Blacknode
- **UI Moderne** : Interface utilisateur avec Tailwind CSS et animations fluides
- **Client-Side** : Traitement PSBT entièrement côté client, aucun backend requis
- **TypeScript** : Code entièrement typé pour une meilleure sécurité
- **Responsive** : Design adaptatif pour mobile et desktop

## 📋 Prérequis

- Node.js 18+ 
- npm, yarn, ou pnpm

## 🔧 Installation

```bash
# Cloner le repository
git clone [url-du-repo]
cd bitcoin-mint-page

# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev
```

Ouvrir [http://localhost:3000](http://localhost:3000) dans votre navigateur.

## 📁 Structure du Projet

```
src/
├── app/                    # App Router de Next.js
│   ├── globals.css        # Styles globaux + Tailwind
│   ├── layout.tsx         # Layout principal
│   └── page.tsx           # Page d'accueil
├── components/
│   ├── layout/            # Composants de mise en page
│   │   ├── Header.tsx     # En-tête avec wallet connect
│   │   └── Footer.tsx     # Pied de page
│   ├── providers/         # Context providers
│   │   └── WalletProvider.tsx # Gestion d'état wallet
│   └── sections/          # Sections de page
│       ├── Hero.tsx       # Section héro
│       ├── MintSection.tsx # Interface de mint
│       └── Features.tsx   # Section fonctionnalités
└── lib/
    └── universal-sdk.ts   # Mock SDK (à remplacer)
```

## 🔗 Intégration SDK Universal/Blacknode

### Étape 1 : Remplacer le Mock SDK

Le fichier `src/lib/universal-sdk.ts` contient actuellement un mock du SDK. Quand le SDK Universal/Blacknode sera disponible :

```typescript
// Remplacer le contenu de universal-sdk.ts par :
import { UniversalSDK } from '@universal/blacknode-sdk'

export const universalSDK = new UniversalSDK({
  network: 'mainnet', // ou 'testnet'
  apiKey: process.env.NEXT_PUBLIC_UNIVERSAL_API_KEY
})

// Les types WalletType, MintConfig, etc. seront fournis par le SDK
export * from '@universal/blacknode-sdk'
```

### Étape 2 : Variables d'environnement

Créer un fichier `.env.local` :

```bash
NEXT_PUBLIC_UNIVERSAL_API_KEY=votre_cle_api
NEXT_PUBLIC_NETWORK=mainnet
```

### Étape 3 : Installer le SDK

```bash
npm install @universal/blacknode-sdk
# ou le nom du package fourni par Zythop
```

## 🎨 Personnalisation

### Couleurs et Style

Modifier les couleurs Bitcoin dans `tailwind.config.js` :

```javascript
theme: {
  extend: {
    colors: {
      'bitcoin-orange': '#F7931A', // Couleur principale
      'bitcoin-dark': '#1a1a1a',  // Arrière-plan sombre
    }
  }
}
```

### Configuration du Mint

Modifier les paramètres dans `src/lib/universal-sdk.ts` (section mock) :

```typescript
async getMintConfig(): Promise<MintConfig> {
  return {
    tokenName: 'Votre Token',     // Nom du token
    symbol: 'VTK',               // Symbole
    totalSupply: 1000000,        // Supply totale
    mintPrice: 0.0001,           // Prix en BTC
    maxMintPerTx: 100,           // Max par transaction
    isActive: true               // Mint actif
  }
}
```

## 🛠️ Scripts Disponibles

```bash
npm run dev      # Serveur de développement
npm run build    # Build de production
npm run start    # Serveur de production
npm run lint     # Vérification ESLint
```

## 🔍 Fonctionnalités Avancées

### Gestion d'État Wallet

Le `WalletProvider` gère automatiquement :
- Connexion/déconnexion wallet
- État de chargement
- Gestion des erreurs
- Actualisation de la config mint

### Composants Prêts à l'Emploi

- **Header** : Navigation avec bouton wallet connect
- **MintSection** : Interface complète de mint avec sélection quantité
- **WalletModal** : Modal de sélection de wallet
- **Features** : Section caractéristiques

## 🚦 État Actuel vs. Production

### ✅ Implémenté (Mock)
- Interface utilisateur complète
- Gestion des états (loading, error, success)
- Simulation de connexion wallet
- Simulation de transactions mint
- Responsive design

### 🔄 À Faire (Intégration SDK)
- Remplacement du mock SDK par le vrai SDK
- Gestion des vraies transactions Bitcoin
- Intégration API Universal/Blacknode
- Tests avec wallets réels

## 💡 Idées d'Extension

### 1. Analytics Dashboard
```typescript
// Ajouter dans src/lib/analytics.ts
export interface MintAnalytics {
  totalMinted: number
  activeMinters: number
  avgMintSize: number
  recentTransactions: Transaction[]
}
```

### 2. Whitelist/Allowlist
```typescript
// Ajouter validation dans MintSection
const isWhitelisted = await checkWhitelist(walletInfo.address)
```

### 3. Mint Scheduler
```typescript
// Ajouter composant countdown
const mintStartTime = new Date('2024-12-01T12:00:00Z')
```

## 📞 Support

- **Discord** : [lien-discord]
- **Documentation** : [lien-docs]  
- **GitHub Issues** : [lien-issues]

## 📄 Licence

MIT - Voir le fichier LICENSE pour plus de détails.

---

**Note Important** : Ce template est prêt pour l'intégration du SDK Universal/Blacknode. La couche mock permet de développer et tester l'interface en attendant la disponibilité du vrai SDK.