# 🚂 Déploiement Railway en 5 Minutes

Railway est la solution la plus simple pour déployer votre application avec SQLite.

## ✅ Pourquoi Railway?

- ✅ **Supporte SQLite** (contrairement à Vercel)
- ✅ **Gratuit** pour commencer ($5 de crédit gratuit/mois)
- ✅ **Déploiement en 1 clic** depuis GitHub
- ✅ **Pas de configuration compliquée**

---

## 🚀 Déploiement en 5 Étapes

### Étape 1: Préparer le Code (2 minutes)

#### 1.1 Vérifier le fichier `railway.json`

Vous avez déjà ce fichier! Vérifiez qu'il contient:

```json
{
  "$schema": "https://railway.app/railway.schema.json",
  "build": {
    "builder": "NIXPACKS"
  },
  "deploy": {
    "startCommand": "node server/index.js",
    "restartPolicyType": "ON_FAILURE",
    "restartPolicyMaxRetries": 10
  }
}
```

#### 1.2 Ajouter un script de build

Dans votre `package.json` racine, vérifiez que vous avez:

```json
{
  "scripts": {
    "start": "node server/index.js",
    "build": "cd client && npm install && npm run build"
  }
}
```

### Étape 2: Pousser sur GitHub (1 minute)

```bash
# Si ce n'est pas déjà fait
git init
git add .
git commit -m "Prêt pour Railway"

# Créer un repo sur GitHub et pousser
git remote add origin https://github.com/votre-username/votre-repo.git
git branch -M main
git push -u origin main
```

### Étape 3: Créer un Compte Railway (30 secondes)

1. Allez sur https://railway.app
2. Cliquez sur **Start a New Project**
3. Connectez-vous avec GitHub

### Étape 4: Déployer (1 minute)

1. Cliquez sur **Deploy from GitHub repo**
2. Sélectionnez votre repository
3. Railway détectera automatiquement votre application Node.js
4. Cliquez sur **Deploy Now**

### Étape 5: Configurer les Variables (30 secondes)

1. Dans votre projet Railway, cliquez sur **Variables**
2. Ajoutez:
   ```
   JWT_SECRET=votre_secret_super_securise_123456
   NODE_ENV=production
   PORT=5000
   ```
3. Cliquez sur **Deploy** pour redémarrer

---

## 🎉 C'est Déployé!

Railway vous donnera une URL comme:
```
https://votre-app.up.railway.app
```

---

## 📊 Initialiser la Base de Données

Après le premier déploiement, vous devez charger les cours:

### Option 1: Via l'API (Recommandé)

1. Créez un compte professeur sur votre app déployée
2. Connectez-vous
3. Allez dans le panneau admin
4. Utilisez "Importer des cours" avec le fichier `contenu-espagnol-complet.json`

### Option 2: Via Railway CLI

```bash
# Installer Railway CLI
npm install -g @railway/cli

# Se connecter
railway login

# Lancer le seed
railway run node server/seed.js
```

---

## 🔧 Commandes Utiles

### Voir les Logs
```bash
railway logs
```

### Redéployer
```bash
git push origin main
# Railway redéploie automatiquement!
```

### Ouvrir l'App
```bash
railway open
```

### Accéder à la Base de Données
```bash
railway shell
# Puis:
sqlite3 spanish_app.db
```

---

## 📱 Configurer un Domaine Personnalisé (Optionnel)

1. Dans Railway, allez dans **Settings**
2. Cliquez sur **Domains**
3. Ajoutez votre domaine personnalisé
4. Suivez les instructions DNS

---

## ⚙️ Configuration Avancée

### Ajouter un Volume Persistant (pour SQLite)

Railway crée automatiquement un volume pour votre base de données SQLite. Si vous voulez le configurer manuellement:

1. Allez dans **Settings** > **Volumes**
2. Ajoutez un volume monté sur `/app`
3. Redéployez

### Variables d'Environnement Recommandées

```env
# Obligatoires
JWT_SECRET=votre_secret_tres_securise
NODE_ENV=production

# Optionnelles
PORT=5000
DATABASE_PATH=./spanish_app.db
```

---

## 🐛 Dépannage

### L'app ne démarre pas
**Vérifiez les logs:**
```bash
railway logs
```

**Causes communes:**
- Dépendances manquantes dans `package.json`
- Port mal configuré
- Erreur dans le code

### La base de données est vide
**Solution:** Initialisez avec les cours via l'API ou le CLI

### Erreur "Cannot find module"
**Solution:** 
```bash
# Localement, vérifiez que tout fonctionne
npm install
npm run build
npm start
```

### Les exercices ne s'affichent pas
**Solution:** Exécutez le seed:
```bash
railway run node server/seed.js
```

---

## 💰 Coûts

Railway offre:
- **$5 de crédit gratuit par mois**
- Suffisant pour une petite application
- Pas de carte de crédit requise pour commencer

Pour votre application:
- Utilisation estimée: **~$3-4/mois**
- Donc **gratuit** avec le crédit mensuel!

---

## 📊 Monitoring

Railway fournit automatiquement:
- 📈 Métriques CPU/RAM
- 📝 Logs en temps réel
- 🔄 Historique des déploiements
- ⚡ Temps de réponse

Accédez-y depuis votre dashboard Railway.

---

## 🎯 Checklist Finale

Avant de partager votre app:

- [ ] App déployée et accessible
- [ ] Base de données initialisée avec les cours
- [ ] Compte professeur créé et testé
- [ ] Compte élève créé et testé
- [ ] Tous les cours affichent leurs exercices
- [ ] Les scores fonctionnent
- [ ] Le panneau admin fonctionne

---

## 🚀 Prochaines Étapes

1. **Testez votre app** sur l'URL Railway
2. **Créez des comptes** de test
3. **Partagez l'URL** avec vos utilisateurs
4. **Surveillez les logs** pour détecter les problèmes

---

## 📚 Ressources

- [Documentation Railway](https://docs.railway.app)
- [Railway CLI](https://docs.railway.app/develop/cli)
- [Railway Discord](https://discord.gg/railway) - Support communautaire

---

**Votre application d'espagnol est maintenant en ligne! 🎉🇪🇸**
