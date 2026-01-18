// Script pour réinitialiser complètement la base de données
const fs = require('fs');
const { execSync } = require('child_process');

console.log('🔄 Réinitialisation de la base de données...\n');

// Étape 1: Supprimer l'ancienne base de données
if (fs.existsSync('./spanish_app.db')) {
  console.log('📁 Suppression de l\'ancienne base de données...');
  try {
    fs.unlinkSync('./spanish_app.db');
    console.log('✅ Base de données supprimée\n');
  } catch (error) {
    console.error('❌ Erreur lors de la suppression:', error.message);
    console.log('💡 Fermez tous les processus Node.js et réessayez\n');
    process.exit(1);
  }
} else {
  console.log('ℹ️  Aucune base de données existante\n');
}

// Étape 2: Réinitialiser avec les nouvelles données
console.log('📚 Chargement des cours et exercices...');
try {
  execSync('node server/seed.js', { stdio: 'inherit' });
} catch (error) {
  console.error('❌ Erreur lors de l\'initialisation');
  process.exit(1);
}

console.log('\n✅ Réinitialisation terminée avec succès !');
console.log('\n📋 Prochaines étapes:');
console.log('  1. Démarrez le serveur: npm run server');
console.log('  2. Dans un autre terminal, démarrez le client: npm run client');
console.log('  3. Ou utilisez: npm run dev (pour démarrer les deux)\n');
