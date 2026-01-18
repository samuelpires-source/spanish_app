# 🚀 Déployer sur Vercel - Guide Visuel Simple

## ⚠️ IMPORTANT: Vercel et SQLite

**Vercel ne supporte PAS SQLite** car c'est une plateforme serverless.

Vous avez 2 options:

### Option 1: Utiliser Railway à la place (RECOMMANDÉ)
→ [Guide Railway en 5 minutes](DEPLOIEMENT-RAILWAY-RAPIDE.md)

### Option 2: Migrer vers PostgreSQL sur Vercel
→ Continuez ce guide

---

## 📋 Option 2: Vercel avec PostgreSQL

### Étape 1: Créer un Compte (1 minute)

1. Allez sur https://vercel.com
2. Cliquez sur **Sign Up**
3. Choisissez **Continue with GitHub**
4. Autorisez Vercel à accéder à vos repos

---

### Étape 2: Pousser sur GitHub (2 minutes)

```bash
# Dans votre dossier de projet
git init
git add .
git commit -m "Prêt pour Vercel"

# Créer un nouveau repo sur GitHub
# Puis:
git remote add origin https://github.com/VOTRE-USERNAME/VOTRE-REPO.git
git branch -M main
git push -u origin main
```

---

### Étape 3: Importer le Projet (1 minute)

1. Dans Vercel, cliquez sur **Add New...** → **Project**
2. Trouvez votre repository GitHub
3. Cliquez sur **Import**

---

### Étape 4: Créer une Base de Données Postgres (2 minutes)

**AVANT de déployer:**

1. Dans votre projet Vercel, cliquez sur **Storage**
2. Cliquez sur **Create Database**
3. Sélectionnez **Postgres**
4. Choisissez le plan **Hobby** (gratuit)
5. Donnez un nom: `spanish-db`
6. Cliquez sur **Create**

---

### Étape 5: Modifier le Code pour PostgreSQL (10 minutes)

#### 5.1 Installer les dépendances

```bash
npm install pg
```

#### 5.2 Créer `server/database.js`

```javascript
const { Pool } = require('pg');
const fs = require('fs');
const path = require('path');

// Utiliser SQLite en local, PostgreSQL en production
const isProduction = process.env.NODE_ENV === 'production';

let db;

if (isProduction) {
  // PostgreSQL pour Vercel
  const pool = new Pool({
    connectionString: process.env.POSTGRES_URL,
    ssl: { rejectUnauthorized: false }
  });
  
  db = {
    query: (sql, params) => pool.query(sql, params),
    get: async (sql, params) => {
      const result = await pool.query(sql, params);
      return result.rows[0];
    },
    all: async (sql, params) => {
      const result = await pool.query(sql, params);
      return result.rows;
    },
    run: async (sql, params) => {
      const result = await pool.query(sql, params);
      return { lastID: result.rows[0]?.id };
    }
  };
} else {
  // SQLite pour développement local
  const sqlite3 = require('sqlite3').verbose();
  const sqliteDb = new sqlite3.Database('./spanish_app.db');
  
  db = {
    get: (sql, params) => new Promise((resolve, reject) => {
      sqliteDb.get(sql, params, (err, row) => {
        if (err) reject(err);
        else resolve(row);
      });
    }),
    all: (sql, params) => new Promise((resolve, reject) => {
      sqliteDb.all(sql, params, (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      });
    }),
    run: (sql, params) => new Promise((resolve, reject) => {
      sqliteDb.run(sql, params, function(err) {
        if (err) reject(err);
        else resolve({ lastID: this.lastID });
      });
    })
  };
}

module.exports = db;
```

#### 5.3 Modifier `server/index.js`

Remplacez:
```javascript
const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./spanish_app.db');
```

Par:
```javascript
const db = require('./database');
```

Puis modifiez toutes les requêtes pour utiliser async/await:

```javascript
// Avant:
db.get('SELECT * FROM users WHERE email = ?', [email], (err, user) => {
  // ...
});

// Après:
const user = await db.get('SELECT * FROM users WHERE email = $1', [email]);
```

**Note:** PostgreSQL utilise `$1, $2, $3` au lieu de `?`

---

### Étape 6: Configurer les Variables (1 minute)

Dans Vercel, allez dans **Settings** → **Environment Variables**

Ajoutez:
```
JWT_SECRET=votre_secret_super_securise_123456
NODE_ENV=production
```

Les variables `POSTGRES_URL`, `POSTGRES_PRISMA_URL`, etc. sont automatiquement ajoutées quand vous créez la base de données.

---

### Étape 7: Déployer (1 minute)

1. Cliquez sur **Deploy**
2. Attendez 2-3 minutes
3. Votre app sera disponible sur `https://votre-app.vercel.app`

---

### Étape 8: Initialiser la Base de Données (2 minutes)

Créez un script `scripts/init-vercel-db.js`:

```javascript
const { Pool } = require('pg');
const fs = require('fs');

const pool = new Pool({
  connectionString: process.env.POSTGRES_URL,
  ssl: { rejectUnauthorized: false }
});

async function init() {
  // Créer les tables
  await pool.query(`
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

  await pool.query(`
    CREATE TABLE IF NOT EXISTS courses (
      id SERIAL PRIMARY KEY,
      title TEXT NOT NULL,
      description TEXT,
      level VARCHAR(50) NOT NULL,
      content TEXT,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS exercises (
      id SERIAL PRIMARY KEY,
      course_id INTEGER REFERENCES courses(id),
      question TEXT NOT NULL,
      options TEXT NOT NULL,
      correct_answer INTEGER NOT NULL,
      points INTEGER DEFAULT 10
    )
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS user_scores (
      id SERIAL PRIMARY KEY,
      user_id INTEGER REFERENCES users(id),
      exercise_id INTEGER REFERENCES exercises(id),
      score INTEGER,
      completed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Charger les cours
  const coursesData = JSON.parse(
    fs.readFileSync('./contenu-espagnol-complet.json', 'utf8')
  );

  for (const course of coursesData) {
    const result = await pool.query(
      'INSERT INTO courses (title, description, level, content) VALUES ($1, $2, $3, $4) RETURNING id',
      [course.title, course.description, course.level, course.content || '']
    );
    
    const courseId = result.rows[0].id;

    if (course.exercises) {
      for (const exercise of course.exercises) {
        await pool.query(
          'INSERT INTO exercises (course_id, question, options, correct_answer, points) VALUES ($1, $2, $3, $4, $5)',
          [courseId, exercise.question, JSON.stringify(exercise.options), exercise.correct_answer, exercise.points]
        );
      }
    }
  }

  console.log('✅ Base de données initialisée!');
  await pool.end();
}

init().catch(console.error);
```

Exécutez localement avec les credentials Vercel:
```bash
POSTGRES_URL="votre_url_postgres" node scripts/init-vercel-db.js
```

---

## 🎉 C'est Déployé!

Votre application est maintenant en ligne sur Vercel avec PostgreSQL!

---

## 🤔 Trop Compliqué?

### Solution Simple: Utilisez Railway!

Railway supporte SQLite nativement, pas besoin de modifier le code:

1. Allez sur https://railway.app
2. Connectez votre repo GitHub
3. Déployez en 1 clic
4. ✅ Fini!

**Guide complet:** [DEPLOIEMENT-RAILWAY-RAPIDE.md](DEPLOIEMENT-RAILWAY-RAPIDE.md)

---

## 📊 Comparaison

| Critère | Vercel + Postgres | Railway + SQLite |
|---------|-------------------|------------------|
| **Modifications code** | ⚠️ Beaucoup | ✅ Aucune |
| **Temps setup** | ~20 minutes | ~5 minutes |
| **Complexité** | ⭐⭐⭐ | ⭐⭐⭐⭐⭐ |
| **Performance** | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ |
| **Gratuit** | ✅ Oui | ✅ Oui |

---

## 💡 Recommandation

**Pour commencer rapidement:** Utilisez Railway

**Pour apprendre PostgreSQL:** Utilisez Vercel

**Pour la meilleure performance:** Utilisez Vercel

---

## 📚 Ressources

- [Documentation Vercel](https://vercel.com/docs)
- [Vercel Postgres](https://vercel.com/docs/storage/vercel-postgres)
- [Guide Railway](DEPLOIEMENT-RAILWAY-RAPIDE.md)
- [Comparaison Plateformes](COMPARAISON-PLATEFORMES.md)

---

**Besoin d'aide? Consultez [TROUBLESHOOTING.md](TROUBLESHOOTING.md)** 🆘
