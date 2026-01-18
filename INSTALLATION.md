# Guide d'Installation - Application d'Apprentissage de l'Espagnol

## ⚠️ Node.js n'est pas installé sur votre système

Pour faire fonctionner cette application, vous devez d'abord installer Node.js.

## 📥 Installation de Node.js

### Étape 1: Télécharger Node.js

Visitez le site officiel de Node.js et téléchargez la version LTS (Long Term Support) :

**🔗 https://nodejs.org/**

Choisissez la version recommandée pour la plupart des utilisateurs (LTS).

### Étape 2: Installer Node.js

1. Double-cliquez sur le fichier téléchargé (node-vXX.XX.X-x64.msi)
2. Suivez l'assistant d'installation
3. Acceptez les paramètres par défaut
4. Cliquez sur "Install"
5. Attendez la fin de l'installation

### Étape 3: Vérifier l'installation

Ouvrez une nouvelle fenêtre PowerShell ou CMD et tapez :

```bash
node --version
npm --version
```

Si vous voyez des numéros de version, l'installation a réussi !

## 🚀 Après l'installation de Node.js

Une fois Node.js installé, revenez dans ce dossier et :

### Option A: Installation automatique (Recommandé)
Double-cliquez sur `install.bat`

### Option B: Installation manuelle

Ouvrez PowerShell ou CMD dans ce dossier et exécutez :

```bash
# 1. Installer les dépendances du serveur
npm install

# 2. Installer les dépendances du client
cd client
npm install
cd ..

# 3. Initialiser la base de données
node server/seed.js
```

## ▶️ Démarrer l'application

### Option A: Démarrage automatique
Double-cliquez sur `start.bat`

### Option B: Démarrage manuel

**Terminal 1 - Serveur Backend:**
```bash
npm run server
```

**Terminal 2 - Client Frontend:**
```bash
cd client
npm start
```

L'application sera accessible sur **http://localhost:3000**

## 🆘 Besoin d'aide ?

Si vous rencontrez des problèmes :

1. Assurez-vous que Node.js est bien installé (vérifiez avec `node --version`)
2. Fermez et rouvrez votre terminal après l'installation de Node.js
3. Vérifiez que vous êtes dans le bon dossier du projet
4. Assurez-vous d'avoir une connexion internet pour télécharger les dépendances

## 📋 Versions recommandées

- Node.js: v18.x ou supérieur (LTS)
- npm: v9.x ou supérieur (inclus avec Node.js)

---

Une fois Node.js installé, cette application vous permettra d'apprendre l'espagnol avec :
- ✅ Système de connexion/inscription
- ✅ Cours par niveaux (débutant, intermédiaire, avancé)
- ✅ Exercices interactifs
- ✅ Système de scores et statistiques