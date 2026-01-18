// Script de diagnostic pour vérifier l'état de l'application
const sqlite3 = require('sqlite3').verbose();
const fs = require('fs');
const path = require('path');

console.log('🔍 Diagnostic de l\'Application d\'Espagnol\n');
console.log('='.repeat(50));

// Vérifier Node.js
console.log('\n📦 Versions:');
console.log(`  Node.js: ${process.version}`);
console.log(`  npm: ${process.env.npm_config_user_agent || 'N/A'}`);

// Vérifier les fichiers essentiels
console.log('\n📁 Fichiers Essentiels:');
const essentialFiles = [
  'package.json',
  'server/index.js',
  'server/seed.js',
  'contenu-espagnol-complet.json',
  '.env'
];

essentialFiles.forEach(file => {
  const exists = fs.existsSync(file);
  console.log(`  ${exists ? '✅' : '❌'} ${file}`);
});

// Vérifier la base de données
console.log('\n🗄️  Base de Données:');
const dbPath = './spanish_app.db';

if (!fs.existsSync(dbPath)) {
  console.log('  ❌ Base de données non trouvée');
  console.log('  💡 Exécutez: node server/seed.js');
} else {
  const db = new sqlite3.Database(dbPath);
  
  db.serialize(() => {
    // Compter les cours
    db.get('SELECT COUNT(*) as count FROM courses', (err, row) => {
      if (err) {
        console.log('  ❌ Erreur lors de la lecture des cours:', err.message);
      } else {
        console.log(`  ✅ Cours: ${row.count}`);
        if (row.count === 0) {
          console.log('  ⚠️  Aucun cours trouvé. Exécutez: node server/seed.js');
        }
      }
    });
    
    // Compter les exercices
    db.get('SELECT COUNT(*) as count FROM exercises', (err, row) => {
      if (err) {
        console.log('  ❌ Erreur lors de la lecture des exercices:', err.message);
      } else {
        console.log(`  ✅ Exercices: ${row.count}`);
        if (row.count === 0) {
          console.log('  ⚠️  Aucun exercice trouvé. Exécutez: node server/seed.js');
        }
      }
    });
    
    // Compter les utilisateurs
    db.get('SELECT COUNT(*) as count FROM users', (err, row) => {
      if (err) {
        console.log('  ❌ Erreur lors de la lecture des utilisateurs:', err.message);
      } else {
        console.log(`  ✅ Utilisateurs: ${row.count}`);
      }
    });
    
    // Vérifier les exercices par cours
    db.all(`
      SELECT c.id, c.title, COUNT(e.id) as nb_exercices 
      FROM courses c 
      LEFT JOIN exercises e ON c.id = e.course_id 
      GROUP BY c.id 
      HAVING COUNT(e.id) = 0
    `, (err, rows) => {
      if (err) {
        console.log('  ❌ Erreur:', err.message);
      } else if (rows.length > 0) {
        console.log(`\n  ⚠️  ${rows.length} cours sans exercices:`);
        rows.forEach(row => {
          console.log(`     - ${row.title} (ID: ${row.id})`);
        });
      } else {
        console.log('  ✅ Tous les cours ont des exercices');
      }
      
      // Fermer la base de données
      db.close(() => {
        console.log('\n' + '='.repeat(50));
        console.log('\n💡 Recommandations:');
        
        if (!fs.existsSync(dbPath) || rows.length > 0) {
          console.log('  1. Réinitialisez la base de données: node server/seed.js');
        }
        
        console.log('  2. Démarrez le serveur: npm run server');
        console.log('  3. Démarrez le client: npm run client');
        console.log('  4. Ou les deux: npm run dev');
        
        console.log('\n📚 Documentation:');
        console.log('  - README.md - Guide principal');
        console.log('  - TROUBLESHOOTING.md - Guide de dépannage');
        console.log('  - GUIDE-ROLES.md - Système de rôles');
        console.log('  - DEPLOIEMENT-CLOUD.md - Déploiement');
        
        console.log('\n✅ Diagnostic terminé!\n');
      });
    });
  });
}
