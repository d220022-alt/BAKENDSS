// cliente.js - Define todas las rutas para la gestión de clientes

const express = require('express');
const router = express.Router();
const sequelize = require('./db'); // Importa la conexión a la DB

// --- OBTENER TODOS los clientes (GET /api/clientes) ---
router.get('/', async (req, res) => {
  try {
    // CORREGIDO: El nombre de la tabla es 'clientes' (plural)
    const [results] = await sequelize.query('SELECT * FROM clientes ORDER BY id_cliente DESC');
    res.status(200).json(results);
  } catch (error) {
    console.error("❌ Error al obtener clientes:", error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

// --- CREAR UN NUEVO cliente (POST /api/clientes) ---
// Esta es la ruta que usará tu formulario para guardar datos.
router.post('/', async (req, res) => {
  const { nombre, correo, telefono, direccion } = req.body;

  // Validación básica
  if (!nombre || !correo) {
    return res.status(400).json({ error: 'El nombre y el correo son obligatorios.' });
  }

  try {
    const sql = `
      INSERT INTO clientes (nombre, correo, telefono, direccion)
      VALUES (:nombre, :correo, :telefono, :direccion)
      RETURNING *;
    `;
    const [result] = await sequelize.query(sql, {
      replacements: {
        nombre,
        correo,
        telefono: telefono || null,
        direccion: direccion || null
      },
      type: sequelize.QueryTypes.INSERT
    });
    res.status(201).json(result[0]); // Devuelve el cliente recién creado
  } catch (error) {
    console.error("❌ Error al crear cliente:", error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

// --- ACTUALIZAR UN cliente existente (PUT /api/clientes/:id) ---
router.put('/:id', async (req, res) => {
    const { id } = req.params;
    const { nombre, correo, telefono, direccion } = req.body;

    if (!nombre || !correo) {
        return res.status(400).json({ error: 'El nombre y el correo son obligatorios.' });
    }

    try {
        const sql = `
            UPDATE clientes
            SET nombre = :nombre, correo = :correo, telefono = :telefono, direccion = :direccion
            WHERE id_cliente = :id
            RETURNING *;
        `;
        const [result] = await sequelize.query(sql, {
            replacements: { id, nombre, correo, telefono: telefono || null, direccion: direccion || null },
            type: sequelize.QueryTypes.UPDATE
        });
        if (result.length === 0) {
            return res.status(404).json({ error: 'Cliente no encontrado' });
        }
        res.status(200).json(result[0]);
    } catch (error) {
        console.error("❌ Error al actualizar cliente:", error);
        res.status(500).json({ error: 'Error interno del servidor' });
    }
});

// --- ELIMINAR UN cliente (DELETE /api/clientes/:id) ---
router.delete('/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const sql = `DELETE FROM clientes WHERE id_cliente = :id;`;
        await sequelize.query(sql, {
            replacements: { id },
            type: sequelize.QueryTypes.DELETE
        });
        res.status(204).send(); // 204 No Content: Éxito, pero no hay nada que devolver
    } catch (error) {
        console.error("❌ Error al eliminar cliente:", error);
        res.status(500).json({ error: 'Error interno del servidor' });
    }
});

module.exports = router;