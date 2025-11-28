const express = require('express');
const IncidentFactory = require('../patterns/factory/IncidentFactory');
const IncidentStore = require('../models/IncidentStore');
const { notify } = require('../services/notifications');

const router = express.Router();

// Listar incidencias
router.get('/', (req, res) => {
  res.json(IncidentStore.list());
});

// Crear incidencia
router.post('/', (req, res) => {
  try {
    const entity = IncidentFactory.create(req.body);
    const saved = IncidentStore.create(entity);
    notify({ type: 'created', data: saved });
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Actualizar estado
router.patch('/:id/status', (req, res) => {
  const updated = IncidentStore.update(req.params.id, { status: req.body.status });
  if (!updated) return res.status(404).json({ error: 'No encontrada' });
  notify({ type: 'updated', data: updated });
  res.json(updated);
});

module.exports = router;