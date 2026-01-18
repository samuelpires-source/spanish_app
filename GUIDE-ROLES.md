# Guide des Rôles - Application d'Apprentissage de l'Espagnol

## 🎭 Système de Rôles

L'application dispose de deux types de profils utilisateur :

### 👨‍🎓 Élève (Utilisateur Standard)
- **Rôle** : `eleve`
- **Accès** : Apprentissage et exercices
- **Fonctionnalités** :
  - ✅ Consulter tous les cours disponibles
  - ✅ Réaliser les exercices
  - ✅ Gagner des points
  - ✅ Suivre ses statistiques personnelles
  - ✅ Filtrer les cours par niveau
  - ❌ Pas d'accès à l'administration
  - ❌ Ne peut pas créer de cours

### 👨‍🏫 Professeur (Administrateur)
- **Rôle** : `professeur`
- **Accès** : Toutes les fonctionnalités + Administration
- **Fonctionnalités** :
  - ✅ Toutes les fonctionnalités d'un élève
  - ✅ **Créer des cours** manuellement
  - ✅ **Ajouter des exercices** aux cours
  - ✅ **Importer des cours** via JSON
  - ✅ **Supprimer des cours** existants
  - ✅ **Voir la liste des élèves** inscrits
  - ✅ **Consulter les détails** de chaque élève
  - ✅ **Suivre les progrès** des élèves
  - ✅ **Voir l'historique** des exercices complétés

## 📝 Inscription

### Créer un Compte Élève
1. Cliquez sur "Créer un compte"
2. Remplissez les informations :
   - Nom d'utilisateur
   - Email
   - Mot de passe
   - Niveau (débutant, intermédiaire, avancé)
   - **Type de compte** : Sélectionnez "Élève"
3. Cliquez sur "S'inscrire"

### Créer un Compte Professeur
1. Cliquez sur "Créer un compte"
2. Remplissez les informations :
   - Nom d'utilisateur
   - Email
   - Mot de passe
   - Niveau (débutant, intermédiaire, avancé)
   - **Type de compte** : Sélectionnez "Professeur"
3. Cliquez sur "S'inscrire"

## 🎯 Interface selon le Rôle

### Interface Élève
```
Navigation :
- Tableau de bord

Tableau de bord :
- Statistiques personnelles
- Liste des cours disponibles
- Filtrage par niveau
```

### Interface Professeur
```
Navigation :
- Tableau de bord
- Gestion des Cours
- Mes Élèves

Tableau de bord :
- Statistiques personnelles
- Liste des cours disponibles
- Bouton "Gestion des Cours"
- Filtrage par niveau

Gestion des Cours :
- Créer un cours
- Ajouter un exercice
- Importer des cours (JSON)
- Gérer les cours existants

Mes Élèves :
- Liste de tous les élèves
- Détails de chaque élève
- Historique des exercices
- Statistiques par élève
```

## 👥 Gestion des Élèves (Professeurs)

### Voir la Liste des Élèves
1. Connectez-vous en tant que professeur
2. Cliquez sur "Mes Élèves" dans la navigation
3. Vous verrez la liste de tous les élèves inscrits avec :
   - Nom d'utilisateur
   - Email
   - Niveau actuel
   - Score total

### Consulter les Détails d'un Élève
1. Dans "Mes Élèves", cliquez sur un élève
2. Vous verrez :
   - **Informations générales** :
     - Email
     - Niveau
     - Score total
     - Nombre d'exercices complétés
     - Date d'inscription
   - **Historique des exercices** :
     - Cours associé
     - Question de l'exercice
     - Score obtenu / Points possibles
     - Date de complétion

### Suivre les Progrès
- **Score total** : Points cumulés par l'élève
- **Exercices complétés** : Nombre total d'exercices réalisés
- **Historique détaillé** : Liste chronologique de tous les exercices
- **Taux de réussite** : Visible via les scores (vert = réussi, rouge = échoué)

## 🔒 Sécurité et Permissions

### Protection des Routes
- Les routes d'administration sont **protégées**
- Seuls les professeurs peuvent :
  - Créer/modifier/supprimer des cours
  - Voir la liste des élèves
  - Accéder aux détails des élèves

### Tentative d'Accès Non Autorisé
Si un élève tente d'accéder aux routes d'administration :
- **Version complète** : Erreur 403 "Accès réservé aux professeurs"
- **Version simple** : Les boutons d'administration ne sont pas affichés

## 🎓 Cas d'Usage

### Scénario 1 : Classe d'Espagnol
1. **Professeur** :
   - Crée un compte professeur
   - Importe ou crée des cours adaptés au niveau de la classe
   - Ajoute des exercices personnalisés
   - Suit les progrès de chaque élève

2. **Élèves** :
   - Créent des comptes élèves
   - Suivent les cours dans l'ordre
   - Réalisent les exercices
   - Gagnent des points

3. **Suivi** :
   - Le professeur consulte régulièrement "Mes Élèves"
   - Identifie les élèves en difficulté
   - Adapte le contenu selon les besoins

### Scénario 2 : Auto-Apprentissage
1. **Utilisateur** :
   - Crée un compte élève
   - Choisit son niveau de départ
   - Progresse à son rythme
   - Suit ses propres statistiques

### Scénario 3 : Plateforme Multi-Professeurs
1. **Plusieurs professeurs** :
   - Chacun crée son compte professeur
   - Contribuent avec leurs propres cours
   - Suivent leurs élèves respectifs
   - Partagent le contenu pédagogique

## 🔄 Migration de Rôle

### Changer le Rôle d'un Utilisateur Existant

**Version Complète (Base de données SQLite)** :
```sql
-- Promouvoir un élève en professeur
UPDATE users SET role = 'professeur' WHERE email = 'email@example.com';

-- Rétrograder un professeur en élève
UPDATE users SET role = 'eleve' WHERE email = 'email@example.com';
```

**Version Simple (localStorage)** :
1. Ouvrez la console du navigateur (F12)
2. Exécutez :
```javascript
// Récupérer les utilisateurs
let users = JSON.parse(localStorage.getItem('spanishAppUsers'));

// Trouver l'utilisateur
let user = users.find(u => u.email === 'email@example.com');

// Changer le rôle
user.role = 'professeur'; // ou 'eleve'

// Sauvegarder
localStorage.setItem('spanishAppUsers', JSON.stringify(users));

// Si c'est l'utilisateur connecté, mettre à jour aussi
if (currentUser.email === 'email@example.com') {
    currentUser.role = 'professeur';
    localStorage.setItem('spanishAppUser', JSON.stringify(currentUser));
}
```

## 📊 Statistiques Disponibles

### Pour les Élèves
- Score total personnel
- Nombre d'exercices complétés
- Niveau actuel
- Historique personnel (via le tableau de bord)

### Pour les Professeurs
- **Statistiques personnelles** (comme élève)
- **Statistiques globales** :
  - Nombre total d'élèves
  - Liste complète des élèves
- **Par élève** :
  - Score total
  - Exercices complétés
  - Historique détaillé
  - Date d'inscription
  - Niveau actuel

## 🎨 Indicateurs Visuels

### Badge de Rôle
- **Élève** : Pas de badge spécial
- **Professeur** : Badge orange "Professeur" dans l'en-tête

### Navigation
- **Élève** : 1 onglet (Tableau de bord)
- **Professeur** : 3 onglets (Tableau de bord, Gestion des Cours, Mes Élèves)

### Boutons
- **Élève** : Pas de bouton d'administration
- **Professeur** : Bouton "Gestion des Cours" visible

## 💡 Conseils

### Pour les Professeurs
- Créez des cours progressifs adaptés au niveau
- Consultez régulièrement les progrès des élèves
- Utilisez l'import JSON pour gagner du temps
- Variez les types d'exercices

### Pour les Élèves
- Commencez par votre niveau
- Complétez tous les exercices d'un cours avant de passer au suivant
- Consultez vos statistiques pour suivre vos progrès
- N'hésitez pas à refaire les exercices

## 🔧 Dépannage

### Je ne vois pas le panneau d'administration
- Vérifiez que vous êtes connecté en tant que **professeur**
- Le badge "Professeur" doit être visible dans l'en-tête
- Déconnectez-vous et reconnectez-vous si nécessaire

### Je ne peux pas créer de cours
- Seuls les **professeurs** peuvent créer des cours
- Vérifiez votre rôle dans le profil
- Contactez un administrateur pour changer votre rôle

### Les élèves ne s'affichent pas
- Assurez-vous d'être connecté en tant que **professeur**
- Vérifiez qu'il y a des élèves inscrits
- Rafraîchissez la page

---

**Le système de rôles permet une gestion flexible de l'application, adaptée aussi bien à l'auto-apprentissage qu'à un usage en classe ! 🎓**