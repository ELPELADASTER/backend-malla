const { Materia } = require('../models/associations');
const { materiaDesbloqueada } = require('../services/desbloqueoService');

exports.listarMalla = async (req, res) => {
  try {
    const materias = await Materia.findAll();
    // Determinar si es electiva por heurística: si el nombre está en la lista de electivas del JSON
    const fs = require('fs');
    const path = require('path');
    const data = JSON.parse(fs.readFileSync(path.join(__dirname, '../correlativas_plan2023.json'), 'utf-8'));
    const nombresElectivas = new Set(data.electivas.map(e => e.nombre));
    const { Correlativa } = require('../models/associations');
    const materiasMap = new Map(materias.map(mat => [mat.id, mat.nombre]));
    const todasCorrelativas = await Correlativa.findAll();
    const result = await Promise.all(materias.map(async m => {
      // Buscar correlativas de esta materia
      const correlativas = todasCorrelativas
        .filter(c => c.materiaOrigenId === m.id)
        .map(c => ({
          id: c.materiaDestinoId,
          nombre: materiasMap.get(c.materiaDestinoId),
          tipo: c.tipo
        }));
      return {
        id: m.id,
        nombre: m.nombre,
        anio: m.anio,
        estado: m.estado,
        desbloqueada: await materiaDesbloqueada(m.id),
        electiva: nombresElectivas.has(m.nombre),
        correlativas
      };
    }));
    res.json({ status: 'success', data: result, message: 'Materias obtenidas correctamente' });
  } catch (err) {
    res.status(500).json({ status: 'error', data: null, message: err.message });
  }
};
