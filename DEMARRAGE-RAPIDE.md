# 🚀 Démarrage Rapide

## Étape 1: Vérifier l'Installation

```bash
# Vérifier que tout est installé
node diagnostic.js
```

Vous devriez voir:
- ✅ 20 cours
- ✅ 70 exercices
- ✅ Tous les cours ont des exercices

## Étape 2: Démarrer l'Application

### Option A: Démarrer Tout en Une Commande
```bash
npm run dev
```

### Option B: Démarrer Séparément

**Terminal 1 - Serveur:**
```bash
npm run server
```

**Terminal 2 - Client:**
```bash
npm run client
```

## Étape 3: Accéder à l'Application

Ouvrez votre navigateur et allez à:
```
http://localhost:3000
```

## Étape 4: Créer un Compte

### Pour un Élève:
1. Cliquez sur "S'inscrire"
2. Remplissez le formulaire
3. Sélectionnez le rôle: **Élève**
4. Choisissez votre niveau: Débutant, Intermédiaire ou Avancé

### Pour un Professeur:
1. Cliquez sur "S'inscrire"
2. Remplissez le formulaire
3. Sélectionnez le rôle: **Professeur**
4. Vous aurez accès au panneau d'administration

## Étape 5: Explorer l'Application

### En tant qu'Élève:
- 📚 Voir tous les cours disponibles
- 📝 Faire des exercices
- 📊 Suivre vos scores
- 🎯 Progresser dans votre apprentissage

### En tant que Professeur:
- 👥 Voir tous les élèves
- 📊 Suivre leurs progrès
- ➕ Créer de nouveaux cours
- ➕ Ajouter des exercices
- 📥 Importer des cours via JSON

## 🔧 En Cas de Problème

### Problème: "Aucun exercice disponible"
```bash
node reset-database.js
```

### Problème: Port déjà utilisé
```bash
# Tuer tous les processus Node
taskkill /F /IM node.exe

# Redémarrer
npm run dev
```

### Problème: Erreur de connexion
1. Vérifiez que le serveur est démarré (port 5000)
2. Vérifiez que le client est démarré (port 3000)
3. Consultez les logs dans les terminaux

## 📚 Documentation Complète

- `README.md` - Guide complet
- `GUIDE-ROLES.md` - Système de rôles (élève/professeur)
- `GUIDE-ADMINISTRATION.md` - Panneau d'administration
- `TROUBLESHOOTING.md` - Résolution de problèmes
- `DEPLOIEMENT-CLOUD.md` - Déployer en ligne

## 🎓 Contenu Disponible

### Niveau Débutant (10 cours)
- Les salutations et présentations
- Les nombres de 0 à 100
- La famille et les relations
- Les couleurs et les vêtements
- Le corps humain
- La maison et les meubles
- Les transports et les voyages
- Les loisirs et les activités
- Les professions et le travail
- L'heure et les moments de la journée

### Niveau Intermédiaire (6 cours)
- Le passé composé (pretérito perfecto)
- L'imparfait (pretérito imperfecto)
- Le futur simple
- Les prépositions de lieu et de temps
- Les pronoms compléments
- La comparaison

### Niveau Avancé (4 cours)
- Le subjonctif présent
- Le conditionnel
- Expressions idiomatiques courantes
- Culture hispanique : fêtes et traditions

## 💡 Conseils

1. **Commencez par votre niveau** - Choisissez le niveau approprié lors de l'inscription
2. **Faites les exercices** - Chaque cours a 3-4 exercices pour pratiquer
3. **Suivez vos progrès** - Votre score total est affiché dans le tableau de bord
4. **Explorez tous les cours** - Vous pouvez accéder à tous les niveaux

## 🆘 Besoin d'Aide?

Consultez `TROUBLESHOOTING.md` pour les problèmes courants et leurs solutions.

---

**Bon apprentissage de l'espagnol ! 🇪🇸**
