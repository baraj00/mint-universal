# Guide de déploiement Simplicity Indexer

## Pourquoi un indexer local ?

Vous voulez les vraies données OP_RETURN, pas de mock. L'indexer Simplicity est le seul qui indexe les vrais tokens Universal Protocol (OP_RETURN).

## Prérequis

1. **Bitcoin Core node** complètement synchronisé avec `txindex=1`
2. **Docker & Docker Compose**
3. **PostgreSQL et Redis** (via Docker)

## Étapes de déploiement

### 1. Cloner le repo Simplicity

```bash
git clone https://github.com/The-Universal-BRC-20-Extension/Simplicity.git
cd Simplicity
```

### 2. Configuration

```bash
# Copier l'exemple de configuration
cp .env.example .env

# Éditer .env avec vos paramètres Bitcoin Core
# BITCOIN_RPC_URL=http://localhost:8332
# BITCOIN_RPC_USER=votre_user
# BITCOIN_RPC_PASSWORD=votre_password
```

### 3. Lancement

```bash
# Démarrer avec Docker Compose
docker-compose up -d

# Vérifier la santé
curl http://localhost:8083/v1/indexer/brc20/health
```

### 4. Test des APIs

```bash
# Lister tous les tokens OP_RETURN
curl http://localhost:8083/v1/indexer/brc20/list

# Détails d'un token spécifique
curl http://localhost:8083/v1/indexer/brc20/OPQT
```

## Intégration avec votre app

Une fois l'indexer local en marche, votre app se connectera automatiquement à `http://localhost:8083/v1/indexer/brc20/list` pour récupérer les vrais tokens OP_RETURN mintables.

## Alternative : Indexer publics

Si des indexers Simplicity publics deviennent disponibles, l'app les détectera automatiquement via les endpoints configurés :

- `https://indexer.whitenode.co/v1/indexer/brc20`
- `https://simplicity.universaltx.space/v1/indexer/brc20`
- `https://api.whitenode.co/v1/indexer/brc20`

## Données OP_RETURN attendues

Format de réponse Simplicity :

```json
{
  "tokens": [
    {
      "tick": "OPQT",
      "max": "21000000",
      "lim": "1000",
      "dec": "18",
      "minted": "5000000",
      "is_mintable": true,
      "holders": 1250,
      "deploy_time": "2024-01-01T00:00:00Z"
    }
  ]
}
```

Tous les tokens retournés par Simplicity sont des vrais tokens OP_RETURN Universal Protocol - exactement ce que vous voulez.