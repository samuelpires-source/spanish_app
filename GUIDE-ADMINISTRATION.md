# Guide d'Administration - Application d'Apprentissage de l'Espagnol

## 🎯 Accès au Panneau d'Administration

### Version Complète (Node.js)
1. Connectez-vous à l'application
2. Allez dans le tableau de bord
3. Cliquez sur "Administration" dans la navigation ou le bouton orange

### Version Simple (HTML)
1. Ouvrez `index.html` dans votre navigateur
2. Connectez-vous ou créez un compte
3. Cliquez sur "Administration" depuis le tableau de bord

## 📝 Créer un Cours Manuellement

### Étapes :
1. **Onglet "Créer un Cours"**
2. Remplissez les champs :
   - **Titre** : Nom du cours (ex: "Les couleurs")
   - **Description** : Description courte (ex: "Apprendre les couleurs en espagnol")
   - **Niveau** : Choisir entre débutant, intermédiaire, avancé
   - **Contenu** : Contenu pédagogique (optionnel)
3. Cliquez sur "Créer le Cours"

### Exemple de contenu :
```
rojo = rouge
azul = bleu
verde = vert
amarillo = jaune
blanco = blanc
negro = noir
```

## ❓ Ajouter des Exercices

### Étapes :
1. **Onglet "Ajouter un Exercice"**
2. Sélectionnez le cours associé
3. Saisissez la question
4. Ajoutez 4 options de réponse
5. Cochez la bonne réponse
6. Définissez les points (1-100)
7. Cliquez sur "Créer l'Exercice"

### Conseils :
- **Points recommandés** :
  - Débutant : 10 points
  - Intermédiaire : 15 points
  - Avancé : 20 points
- Variez les types de questions (traduction, compréhension, grammaire)

## 📥 Importer des Cours via JSON

### Format JSON requis :
```json
[
  {
    "title": "Titre du cours",
    "description": "Description du cours",
    "level": "debutant",
    "content": "Contenu pédagogique",
    "exercises": [
      {
        "question": "Question de l'exercice ?",
        "options": ["Option 1", "Option 2", "Option 3", "Option 4"],
        "correct_answer": 0,
        "points": 10
      }
    ]
  }
]
```

### Étapes d'import :
1. **Onglet "Importer des Cours"**
2. Copiez votre JSON dans la zone de texte
3. Cliquez sur "Importer les Cours"
4. Vérifiez les messages de succès/erreur

### Fichiers d'exemple fournis :
- **Version complète** : `exemple-import-cours.json`
- **Version simple** : `exemple-import.json`

## 🗑️ Gérer les Cours Existants

### Fonctionnalités :
1. **Onglet "Gérer les Cours"**
2. Voir tous les cours avec leurs détails
3. Supprimer des cours (avec confirmation)
4. Voir le nombre d'exercices par cours

### ⚠️ Attention :
- La suppression d'un cours supprime aussi tous ses exercices
- Cette action est irréversible
- Les scores des utilisateurs pour ces exercices seront perdus

## 🎨 Conseils pour Créer du Contenu

### Structure d'un bon cours :
1. **Titre clair** : Indique le sujet précis
2. **Description** : Explique ce que l'apprenant va découvrir
3. **Contenu pédagogique** : 
   - Vocabulaire avec traductions
   - Règles de grammaire
   - Exemples concrets
4. **Exercices variés** :
   - Questions de vocabulaire
   - Exercices de conjugaison
   - Compréhension

### Exemples de sujets :
- **Débutant** : Couleurs, animaux, famille, nourriture, vêtements
- **Intermédiaire** : Verbes irréguliers, temps du passé, expressions courantes
- **Avancé** : Subjonctif, conditionnel, expressions idiomatiques

### Bonnes pratiques :
- Commencez par des mots simples
- Progressez graduellement en difficulté
- Incluez des exemples dans le contenu
- Variez les types de questions
- Testez vos exercices avant de les publier

## 🔧 Dépannage

### Problèmes courants :

**Import JSON échoue :**
- Vérifiez la syntaxe JSON (utilisez un validateur en ligne)
- Assurez-vous que tous les champs requis sont présents
- Vérifiez que `correct_answer` correspond à un index valide (0-3)

**Exercice ne s'affiche pas :**
- Vérifiez que le cours associé existe
- Assurez-vous que toutes les options sont remplies
- Vérifiez que la bonne réponse est cochée

**Cours ne se sauvegarde pas :**
- Version simple : Vérifiez que le localStorage fonctionne
- Version complète : Vérifiez la connexion au serveur

## 📚 Ressources Utiles

### Pour créer du contenu :
- Dictionnaires en ligne (WordReference, Linguee)
- Grammaires espagnoles
- Sites d'apprentissage existants pour inspiration

### Outils JSON :
- JSONLint.com (validation JSON)
- JSON Formatter (formatage)

---

**Bon travail dans la création de vos cours d'espagnol ! 🇪🇸**