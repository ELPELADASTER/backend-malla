const { cambiarEstado } = require('../services/estadoService');
const { Materia } = require('../models/associations');
const { materiaDesbloqueada } = require('../services/desbloqueoService');
const fs = require('fs');
const path = require('path');

exports.cambiarEstado = async (req, res) => {
  const { id } = req.params;
  const { nuevoEstado, ...extra } = req.body;
  console.log('Body recibido en cambio de estado:', req.body); // Log para depuración
  try {
    await cambiarEstado(id, nuevoEstado, extra);
    // Traer todas las materias actualizadas y calcular desbloqueo y electiva
    const materias = await Materia.findAll();
    const data = JSON.parse(fs.readFileSync(path.join(__dirname, '../correlativas_plan2023.json'), 'utf-8'));
    const nombresElectivas = new Set(data.electivas.map(e => e.nombre));
    const result = await Promise.all(materias.map(async m => ({
      id: m.id,
      nombre: m.nombre,
      anio: m.anio,
      estado: m.estado,
      desbloqueada: await materiaDesbloqueada(m.id),
      electiva: nombresElectivas.has(m.nombre)
    })));
    res.json({ status: 'success', data: result, message: 'Materias actualizadas correctamente' });
  } catch (err) {
    res.status(400).json({ status: 'error', data: null, message: err.message });
  }
};
