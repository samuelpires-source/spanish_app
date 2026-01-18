# 🔧 Guide de Dépannage

## Problème : "Aucun exercice disponible pour ce cours"

### ✅ RÉSOLU - Solution Automatique

```bash
# Utiliser le script de réinitialisation automatique
node reset-database.js
```

### Solution Manuelle (si nécessaire)

```bash
# Supprimer l'ancienne base de données
del spanish_app.db

# Réinitialiser avec les nouvelles données
node server/seed.js
```

**Note:** Le problème était lié à la façon dont les exercices étaient liés aux cours dans la base de données. Le script `seed.js` a été corrigé pour utiliser les callbacks SQLite correctement.

### Solution 2 : Vérifier la Base de Données

```bash
# Installer sqlite3 CLI si nécessaire
npm install -g sqlite3

# Ouvrir la base de données
sqlite3 spanish_app.db

# Vérifier les cours
SELECT COUNT(*) FROM courses;

# Vérifier les exercices
SELECT COUNT(*) FROM exercises;

# Voir les exercices par cours
SELECT c.title, COUNT(e.id) as nb_exercices 
FROM courses c 
LEFT JOIN exercises e ON c.id = e.course_id 
GROUP BY c.id;

# Quitter
.exit
```

### Solution 3 : Vérifier les Logs du Serveur

Regardez les logs du serveur pour voir s'il y a des erreurs lors de la récupération des exercices.

### Solution 4 : Vérifier la Route API

Testez directement la route API dans votre navigateur ou avec curl :

```bash
# Remplacez YOUR_TOKEN par votre token JWT
curl -H "Authorization: Bearer YOUR_TOKEN" http://localhost:5000/api/courses/1/exercises
```

### Solution 5 : Vérifier le Frontend

Ouvrez la console du navigateur (F12) et vérifiez s'il y a des erreurs JavaScript.

---

## Problème : Erreur de Connexion au Serveur

### Vérifications :
1. Le serveur est-il démarré ? `npm run server`
2. Le port 5000 est-il disponible ?
3. Y a-t-il des erreurs dans la console du serveur ?

### Solution :
```bash
# Arrêter tous les processus Node
taskkill /F /IM node.exe

# Redémarrer le serveur
npm run server
```

---

## Problème : "Token invalide" ou "Token d'accès requis"

### Solution :
1. Déconnectez-vous
2. Reconnectez-vous
3. Le token sera régénéré

---

## Problème : Les Cours ne s'Affichent Pas

### Vérifications :
1. La base de données est-elle initialisée ?
2. Le serveur est-il démarré ?
3. Y a-t-il des erreurs dans la console ?

### Solution :
```bash
# Réinitialiser la base de données
node server/seed.js

# Redémarrer le serveur
npm run server
```

---

## Problème : Erreur "Cannot find module"

### Solution :
```bash
# Réinstaller les dépendances
npm install

# Réinstaller les dépendances du client
cd client
npm install
cd ..
```

---

## Problème : Le Build du Client Échoue

### Solution :
```bash
cd client

# Nettoyer le cache
npm cache clean --force

# Supprimer node_modules
rmdir /s /q node_modules

# Réinstaller
npm install

# Tester le build
npm run build
```

---

## Problème : Port 5000 Déjà Utilisé

### Solution Windows :
```bash
# Trouver le processus utilisant le port 5000
netstat -ano | findstr :5000

# Tuer le processus (remplacez PID par le numéro trouvé)
taskkill /PID <PID> /F
```

### Ou Changer le Port :
Modifiez `.env` :
```
PORT=5001
```

---

## Problème : Base de Données Corrompue

### Solution :
```bash
# Sauvegarder l'ancienne base (si nécessaire)
copy spanish_app.db spanish_app.db.backup

# Supprimer la base corrompue
del spanish_app.db

# Réinitialiser
node server/seed.js
```

---

## Problème : Scores ne se Sauvegardent Pas

### Vérifications :
1. Êtes-vous connecté ?
2. Le token est-il valide ?
3. Y a-t-il des erreurs dans la console ?

### Solution :
1. Vérifiez les logs du serveur
2. Testez la route `/api/exercises/:id/submit`
3. Vérifiez que la table `user_scores` existe

---

## Problème : Version Simple - Données Perdues

### Cause :
Les données sont stockées dans `localStorage` du navigateur.

### Solutions :
1. Ne pas effacer les données du navigateur
2. Exporter vos données régulièrement
3. Utiliser la version complète avec base de données

---

## Commandes Utiles

### Vérifier l'État de l'Application
```bash
# Vérifier Node.js
node --version

# Vérifier npm
npm --version

# Vérifier les processus Node
tasklist | findstr node

# Vérifier les ports utilisés
netstat -ano | findstr :5000
netstat -ano | findstr :3000
```

### Logs et Débogage
```bash
# Démarrer le serveur en mode verbose
DEBUG=* node server/index.js

# Voir les logs en temps réel
npm run server
```

### Nettoyage Complet
```bash
# Supprimer tous les node_modules
rmdir /s /q node_modules
cd client
rmdir /s /q node_modules
cd ..

# Supprimer la base de données
del spanish_app.db

# Réinstaller tout
npm run install-all

# Réinitialiser la base de données
node server/seed.js
```

---

## Obtenir de l'Aide

### Informations à Fournir :
1. Message d'erreur exact
2. Logs du serveur
3. Logs de la console du navigateur
4. Étapes pour reproduire le problème
5. Version de Node.js : `node --version`
6. Système d'exploitation

### Où Demander de l'Aide :
- GitHub Issues (si le projet est sur GitHub)
- Stack Overflow
- Forums de développement

---

## Prévention des Problèmes

### Bonnes Pratiques :
1. ✅ Toujours commiter avant de faire des changements majeurs
2. ✅ Tester localement avant de déployer
3. ✅ Garder les dépendances à jour
4. ✅ Sauvegarder la base de données régulièrement
5. ✅ Lire les logs d'erreur attentivement
6. ✅ Utiliser `.env` pour les configurations
7. ✅ Ne jamais commiter `.env` ou `spanish_app.db`

---

**Si le problème persiste, n'hésitez pas à demander de l'aide ! 🆘**