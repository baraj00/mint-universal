# 🚀 Guide de Déploiement sur Vercel

## Étapes de Déploiement

### 1. Préparer le Repository Git

```bash
# Initialiser git (si pas encore fait)
git init

# Ajouter tous les fichiers
git add .

# Commit initial
git commit -m "Initial commit - Bitcoin BRC-20 Mint Platform"

# Ajouter remote GitHub (remplacer par votre URL)
git remote add origin https://github.com/votre-username/bitcoin-mint-platform.git

# Push vers GitHub
git push -u origin main
```

### 2. Déployer sur Vercel

#### Option A : Via CLI Vercel
```bash
# Installer Vercel CLI
npm i -g vercel

# Login Vercel
vercel login

# Déployer
vercel --prod
```

#### Option B : Via Dashboard Vercel (Recommandé)

1. Aller sur [vercel.com](https://vercel.com)
2. Cliquer "New Project"
3. Importer votre repository GitHub
4. Configurer les settings :
   - **Framework Preset** : Next.js
   - **Root Directory** : ./
   - **Build Command** : `npm run build`
   - **Output Directory** : `.next`
   - **Install Command** : `npm install`

### 3. Variables d'Environnement (Optionnel)

Si vous ajoutez des variables d'environnement plus tard :

```bash
# Dans Vercel Dashboard > Project Settings > Environment Variables
NEXT_PUBLIC_NETWORK=mainnet
NEXT_PUBLIC_API_URL=https://whitenode.co/api
```

### 4. Configuration Automatique

Le fichier `vercel.json` est déjà configuré pour :
- ✅ API Routes optimisées
- ✅ Timeout de 10s pour les API calls
- ✅ Routing correct
- ✅ Variables d'environnement

### 5. Domaine Personnalisé (Optionnel)

Dans Vercel Dashboard :
1. Aller dans Project Settings > Domains
2. Ajouter votre domaine personnalisé
3. Configurer les DNS selon les instructions

## 📊 Monitoring et Analytics

### Vercel Analytics (Gratuit)
```bash
npm install @vercel/analytics
```

Ajouter dans `layout.tsx` :
```typescript
import { Analytics } from '@vercel/analytics/react'

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
```

## 🔧 Configuration Avancée

### Custom Build Settings
```json
{
  "buildCommand": "npm run build",
  "outputDirectory": ".next",
  "installCommand": "npm install --frozen-lockfile"
}
```

### Headers de Sécurité
Le projet inclut automatiquement :
- CORS configuré pour les API
- Headers de sécurité Next.js
- Optimisations de performance

## 🌐 URLs de Production

Après déploiement, votre site sera disponible sur :
- `https://votre-project.vercel.app`
- `https://votre-domaine.com` (si configuré)

### APIs disponibles :
- `GET /api/tokens` - Liste des tokens mintables OP_RETURN

## 🔍 Tests Post-Déploiement

1. **Vérifier le chargement** : Site accessible
2. **Tester l'API** : `/api/tokens` retourne bien les données
3. **Vérifier les liens** : Tous les liens externes fonctionnent
4. **Mobile responsive** : Test sur mobile
5. **Performance** : Vérifier les Core Web Vitals

## 🚨 Troubleshooting

### Erreur de Build
```bash
# Nettoyer et rebuilder localement
rm -rf .next
npm run build
```

### API Timeout
- Les API calls vers Whitenode peuvent prendre jusqu'à 10s
- Configuration déjà optimisée dans `vercel.json`

### Erreur 404 sur les routes
- Vérifier que `vercel.json` est bien à la racine
- S'assurer que les routes sont bien dans `app/`

## 📈 Optimisations Performance

### Déjà incluses :
- ✅ Image optimization Next.js
- ✅ Automatic static optimization  
- ✅ API routes optimisées
- ✅ CSS/JS minification
- ✅ Gzip compression

### Recommandations supplémentaires :
- Ajouter `<link rel="preload">` pour fonts critiques
- Implémenter lazy loading pour images
- Utiliser React.memo pour composants lourds

---

🎉 **Votre plateforme Bitcoin BRC-20 est maintenant live !**