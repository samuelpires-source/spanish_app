# 🚀 Guide de Déploiement sur Vercel

## ⚠️ Important: Limitation SQLite

Vercel est une plateforme **serverless** qui ne supporte pas SQLite car il n'y a pas de système de fichiers persistant. Vous avez deux options:

### Option A: Utiliser une Base de Données Cloud (Recommandé)
### Option B: Déployer sur une Autre Plateforme

---

## 📋 Option A: Vercel avec Base de Données Cloud

### Solution 1: Vercel Postgres (Recommandé)

Vercel propose sa propre base de données PostgreSQL gratuite.

#### Étape 1: Créer un Compte Vercel

1. Allez sur https://vercel.com
2. Créez un compte (gratuit)
3. Connectez votre compte GitHub

#### Étape 2: Créer une Base de Données Vercel Postgres

1. Dans votre dashboard Vercel, cliquez sur **Storage**
2. Cliquez sur **Create Database**
3. Sélectionnez **Postgres**
4. Choisissez le plan gratuit (Hobby)
5. Donnez un nom à votre base de données

#### Étape 3: Modifier le Code pour PostgreSQL

**Installer les dépendances:**
```bash
npm install pg
```

**Créer `server/db-postgres.js`:**
```javascript
const { Pool } = require('pg');

const pool = new Pool({
  connectionString: process.env.POSTGRES_URL,
  ssl: {
    rejectUnauthorized: false
  }
});

// Initialiser les tables
const initDatabase = async () => {
  const client = await pool.connect();
  try {
    await client.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        username VARCHAR(255) UNIQUE NOT NULL,
        email VARCHAR(255) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        role VARCHAR(50) DEFAULT 'eleve',
        level VARCHAR(50) DEFAULT 'debutant',
        total_score INTEGER DEFAULT 0,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    await client.query(`
      CREATE TABLE IF NOT EXISTS courses (
        id SERIAL PRIMARY KEY,
        title TEXT NOT NULL,
        description TEXT,
        level VARCHAR(50) NOT NULL,
        content TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    await client.query(`
      CREATE TABLE IF NOT EXISTS exercises (
        id SERIAL PRIMARY KEY,
        course_id INTEGER REFERENCES courses(id),
        question TEXT NOT NULL,
        options TEXT NOT NULL,
        correct_answer INTEGER NOT NULL,
        points INTEGER DEFAULT 10
      )
    `);

    await client.query(`
      CREATE TABLE IF NOT EXISTS user_scores (
        id SERIAL PRIMARY KEY,
        user_id INTEGER REFERENCES users(id),
        exercise_id INTEGER REFERENCES exercises(id),
        score INTEGER,
        completed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    console.log('✅ Tables créées avec succès');
  } finally {
    client.release();
  }
};

module.exports = { pool, initDatabase };
```

#### Étape 4: Pousser sur GitHub

```bash
# Initialiser git si ce n'est pas déjà fait
git init
git add .
git commit -m "Prêt pour Vercel"

# Créer un repo sur GitHub et pousser
git remote add origin https://github.com/votre-username/votre-repo.git
git branch -M main
git push -u origin main
```

#### Étape 5: Déployer sur Vercel

1. Allez sur https://vercel.com/dashboard
2. Cliquez sur **Add New Project**
3. Importez votre repository GitHub
4. Vercel détectera automatiquement votre configuration
5. Dans **Environment Variables**, ajoutez:
   - `JWT_SECRET`: votre clé secrète
   - `NODE_ENV`: production
   - `POSTGRES_URL`: (sera automatiquement ajouté si vous liez la base de données)
6. Cliquez sur **Deploy**

#### Étape 6: Lier la Base de Données

1. Dans votre projet Vercel, allez dans **Storage**
2. Cliquez sur **Connect Store**
3. Sélectionnez votre base de données Postgres
4. Les variables d'environnement seront automatiquement ajoutées

#### Étape 7: Initialiser les Données

Créez un script pour charger les cours initiaux via l'API `/api/init-database` en tant que professeur.

---

### Solution 2: Vercel avec Supabase (Alternative Gratuite)

Supabase est une alternative gratuite à Firebase avec PostgreSQL.

#### Étape 1: Créer un Compte Supabase

1. Allez sur https://supabase.com
2. Créez un compte gratuit
3. Créez un nouveau projet

#### Étape 2: Obtenir les Credentials

Dans votre projet Supabase:
1. Allez dans **Settings** > **Database**
2. Copiez la **Connection String**

#### Étape 3: Configurer Vercel

Dans les variables d'environnement Vercel, ajoutez:
```
POSTGRES_URL=votre_connection_string_supabase
JWT_SECRET=votre_secret
NODE_ENV=production
```

---

## 📋 Option B: Plateformes Alternatives (avec SQLite)

Si vous voulez garder SQLite, utilisez ces plateformes:

### 1. Railway (Recommandé pour SQLite)

**Avantages:**
- ✅ Supporte SQLite
- ✅ Gratuit pour commencer
- ✅ Très simple

**Déploiement:**
```bash
# Installer Railway CLI
npm install -g @railway/cli

# Se connecter
railway login

# Déployer
railway up
```

Plus d'infos: https://railway.app

### 2. Render

**Avantages:**
- ✅ Supporte SQLite avec volumes persistants
- ✅ Gratuit
- ✅ Simple

**Déploiement:**
1. Allez sur https://render.com
2. Créez un compte
3. Connectez votre repo GitHub
4. Sélectionnez **Web Service**
5. Configurez:
   - Build Command: `npm install && cd client && npm install && npm run build`
   - Start Command: `node server/index.js`
6. Ajoutez un **Persistent Disk** pour SQLite

### 3. Fly.io

**Avantages:**
- ✅ Supporte SQLite avec volumes
- ✅ Gratuit pour petits projets
- ✅ Très performant

**Déploiement:**
```bash
# Installer Fly CLI
curl -L https://fly.io/install.sh | sh

# Se connecter
fly auth login

# Lancer l'app
fly launch

# Créer un volume pour SQLite
fly volumes create spanish_data --size 1

# Déployer
fly deploy
```

---

## 🎯 Recommandation Finale

### Pour Vercel:
**Utilisez Vercel Postgres** - C'est gratuit, intégré, et parfait pour votre application.

### Pour Garder SQLite:
**Utilisez Railway** - Le plus simple et gratuit.

---

## 📝 Checklist de Déploiement

### Avant de Déployer:

- [ ] Code poussé sur GitHub
- [ ] `.env` ajouté au `.gitignore`
- [ ] Variables d'environnement configurées
- [ ] Base de données choisie et configurée
- [ ] Build du client testé localement: `cd client && npm run build`
- [ ] Serveur testé en mode production: `NODE_ENV=production node server/index.js`

### Après le Déploiement:

- [ ] Tester l'inscription
- [ ] Tester la connexion
- [ ] Tester l'affichage des cours
- [ ] Tester les exercices
- [ ] Tester le panneau admin (professeur)
- [ ] Vérifier les scores

---

## 🆘 Problèmes Courants

### Erreur: "Cannot find module"
**Solution:** Vérifiez que toutes les dépendances sont dans `package.json`

### Erreur: "Database locked"
**Solution:** Utilisez PostgreSQL au lieu de SQLite sur Vercel

### Erreur: "Build failed"
**Solution:** Testez le build localement:
```bash
cd client
npm run build
```

### Les exercices ne s'affichent pas
**Solution:** Initialisez la base de données avec le script de seed ou via l'API

---

## 📚 Ressources

- [Documentation Vercel](https://vercel.com/docs)
- [Vercel Postgres](https://vercel.com/docs/storage/vercel-postgres)
- [Supabase](https://supabase.com/docs)
- [Railway](https://docs.railway.app)
- [Render](https://render.com/docs)

---

## 💡 Conseil Pro

Pour un déploiement rapide et sans complications:
1. **Utilisez Railway** si vous voulez garder SQLite
2. **Utilisez Vercel + Vercel Postgres** si vous voulez la meilleure performance

Les deux options sont gratuites et fonctionnent parfaitement! 🚀
