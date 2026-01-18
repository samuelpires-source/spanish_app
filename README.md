# Application d'Apprentissage de l'Espagnol

Une application web complète pour apprendre l'espagnol avec un système de cours, d'exercices et de scores.

## 🚀 Démarrage Rapide

**Nouveau?** Consultez le [Guide de Démarrage Rapide](DEMARRAGE-RAPIDE.md) pour commencer en 5 minutes!

**Déployer en ligne?** Consultez le [Résumé de Déploiement](DEPLOIEMENT-RESUME.md) pour mettre votre app en ligne!

## Fonctionnalités

- **Système d'authentification** : Inscription et connexion des utilisateurs
- **Niveaux d'apprentissage** : Débutant, Intermédiaire, Avancé
- **Cours structurés** : 18 cours complets avec contenu pédagogique riche
- **Exercices interactifs** : 64 exercices avec questions à choix multiples
- **Système de scores** : Suivi des progrès et points gagnés
- **Tableau de bord** : Statistiques personnalisées pour chaque utilisateur
- **Panneau d'administration** : Création et gestion de cours personnalisés
- **Import/Export** : Importation de cours via fichiers JSON
- **Contenu généré par IA** : Cours créés par agent spécialisé en pédagogie

## Technologies utilisées

### Backend
- Node.js avec Express
- SQLite pour la base de données
- JWT pour l'authentification
- bcryptjs pour le hachage des mots de passe

### Frontend
- React.js
- CSS moderne avec effets de transparence
- Interface responsive

## Installation

### Prérequis
- Node.js (version 14 ou supérieure)
- npm ou yarn

### Étapes d'installation

1. **Cloner le projet**
   ```bash
   git clone <url-du-repo>
   cd spanish-learning-app
   ```

2. **Installer les dépendances du serveur**
   ```bash
   npm install
   ```

3. **Installer les dépendances du client**
   ```bash
   cd client
   npm install
   cd ..
   ```

4. **Initialiser la base de données avec des données d'exemple**
   ```bash
   node server/seed.js
   ```

## Utilisation

### Démarrer l'application

1. **Démarrer le serveur backend**
   ```bash
   npm run server
   ```
   Le serveur sera accessible sur http://localhost:5000

2. **Démarrer le client frontend** (dans un nouveau terminal)
   ```bash
   npm run client
   ```
   L'application sera accessible sur http://localhost:3000

3. **Ou démarrer les deux en même temps**
   ```bash
   npm run dev
   ```

### Utilisation de l'application

1. **Inscription/Connexion**
   - Créez un compte en choisissant votre niveau (débutant, intermédiaire, avancé)
   - Ou connectez-vous avec un compte existant

2. **Navigation**
   - Consultez votre tableau de bord avec vos statistiques
   - Parcourez les cours disponibles selon votre niveau
   - Filtrez les cours par niveau

3. **Apprentissage**
   - Cliquez sur un cours pour voir son contenu
   - Réalisez les exercices associés
   - Gagnez des points en répondant correctement

## Structure du projet

```
spanish-learning-app/
├── server/
│   ├── index.js          # Serveur Express principal
│   └── seed.js           # Script d'initialisation des données
├── client/
│   ├── public/
│   │   └── index.html    # Template HTML
│   └── src/
│       ├── components/   # Composants React
│       ├── App.js        # Composant principal
│       ├── App.css       # Styles CSS
│       └── index.js      # Point d'entrée React
├── package.json          # Dépendances du serveur
├── .env                  # Variables d'environnement
└── README.md
```

## API Endpoints

### Authentification
- `POST /api/register` - Inscription
- `POST /api/login` - Connexion

### Cours
- `GET /api/courses` - Liste des cours (avec filtre par niveau)
- `GET /api/courses/:id` - Détails d'un cours

### Exercices
- `GET /api/courses/:courseId/exercises` - Exercices d'un cours
- `POST /api/exercises/:exerciseId/submit` - Soumettre une réponse

### Utilisateur
- `GET /api/user/stats` - Statistiques de l'utilisateur

## Base de données

L'application utilise SQLite avec les tables suivantes :
- `users` - Informations des utilisateurs
- `courses` - Cours disponibles
- `exercises` - Exercices et questions
- `user_scores` - Scores des utilisateurs

## Données d'exemple

Le script `server/seed.js` initialise la base de données avec :
- **18 cours complets** répartis sur 3 niveaux
- **64 exercices** avec questions variées
- **Contenu pédagogique riche** généré par agent spécialisé
- **Progression structurée** du vocabulaire de base à la grammaire avancée

### Répartition du contenu :
- **Débutant (10 cours)** : Vocabulaire de base, phrases simples
- **Intermédiaire (6 cours)** : Temps verbaux, grammaire avancée  
- **Avancé (4 cours)** : Subjonctif, expressions idiomatiques, culture

Voir `NOUVEAU-CONTENU.md` pour plus de détails.

## Développement

### Ajouter de nouveaux cours
1. Insérer dans la table `courses`
2. Ajouter les exercices correspondants dans `exercises`

### Personnaliser l'interface
- Modifier les styles dans `client/src/App.css`
- Adapter les composants React selon vos besoins

## Sécurité

- Mots de passe hachés avec bcryptjs
- Authentification JWT
- Validation des données côté serveur
- Protection CORS configurée

## Licence

Ce projet est sous licence MIT.

## 🚀 Déploiement Cloud

Votre application peut être déployée gratuitement sur plusieurs plateformes cloud :

### Déploiement Rapide (5 minutes)
Consultez **`DEPLOIEMENT-RAPIDE.md`** pour un guide express

### Déploiement Complet
Consultez **`DEPLOIEMENT-CLOUD.md`** pour toutes les options :
- ✅ **Vercel** (Recommandé - Gratuit)
- ✅ **Heroku** (Avec base de données)
- ✅ **Railway** (Moderne et simple)
- ✅ **Render** (Fiable)
- ✅ **GitHub Pages** (Version simple uniquement)

### Checklist de Déploiement
Consultez **`CHECKLIST-DEPLOIEMENT.md`** pour ne rien oublier

### Fichiers de Configuration Inclus
- `vercel.json` - Configuration Vercel
- `Procfile` - Configuration Heroku
- `railway.json` - Configuration Railway
- `render.yaml` - Configuration Render
- `.env.example` - Variables d'environnement

**🌍 Votre application sera accessible partout dans le monde !**