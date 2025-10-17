// db.js - Gestiona la conexión a la base de datos

require('dotenv').config();
const { Sequelize } = require('sequelize');

// Construimos la URL de conexión a partir de tus variables en .env
const DATABASE_URL = `postgres://${process.env.DB_USER}:${process.env.DB_PASS}@${process.env.DB_HOST}:5432/${process.env.DB_NAME}`;

if (!process.env.DB_NAME) {
  console.error('❌ ERROR: Las variables de entorno de la base de datos no están definidas en .env');
  process.exit(1);
}

const sequelize = new Sequelize(DATABASE_URL, {
  dialect: 'postgres',
  logging: false, // Desactiva los logs de SQL en la consola para un output más limpio
});

// Probar la conexión al iniciar
sequelize.authenticate()
  .then(() => console.log('✅ Conexión a la base de datos establecida correctamente.'))
  .catch(err => console.error('❌ No se pudo conectar a la base de datos:', err));

module.exports = sequelize; // Exporta la instancia de Sequelize