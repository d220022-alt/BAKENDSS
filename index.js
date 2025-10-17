// server.js - El punto de entrada principal de tu aplicación

require('dotenv').config(); // Carga las variables de entorno

const express = require('express');
const cors = require('cors');
const clienteRoutes = require('./cliente'); // Importa las rutas de cliente.js
const db = require('./db'); // Importa la conexión para probarla

const app = express();
const PORT = process.env.PORT || 4000;

app.get("/", (req, res) => {
  res.send("Backend funcionando ✅");
});

// --- Middlewares Esenciales ---
app.use(cors()); // Permite que tu frontend haga peticiones a este servidor
app.use(express.json()); // Permite al servidor entender el JSON que envía el frontend

// --- Ruta Principal de la API ---
app.use('/api/clientes', clienteRoutes); // Todas las rutas en cliente.js empezarán con /api/clientes

// --- Inicio del Servidor ---
app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});