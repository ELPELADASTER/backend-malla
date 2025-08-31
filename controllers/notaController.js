const { Materia, Nota } = require('../models/associations');
const { asignarNota } = require('../services/notaService');
const { calcularPromedio } = require('../services/promedioService');


exports.listarNotas = async (req, res) => {
  try {
  const materias = await Materia.findAll({ where: { estado: 'aprobada' }, include: [{ model: Nota, as: 'Nota' }] });
    const result = materias.map(m => ({
      id: m.id,
      nombre: m.nombre,
      nota: m.Nota ? m.Nota.nota : null
    }));
    res.json({ status: 'success', data: result, message: 'Notas listadas correctamente' });
  } catch (err) {
    res.status(500).json({ status: 'error', data: null, message: err.message });
  }
};


exports.promedio = async (req, res) => {
  try {
    const promedio = await calcularPromedio();
    res.json({ status: 'success', data: { promedio }, message: 'Promedio calculado correctamente' });
  } catch (err) {
    res.status(500).json({ status: 'error', data: null, message: err.message });
  }
};


exports.asignarNota = async (req, res) => {
  const { materiaId, valor } = req.body;
  try {
    const nota = await asignarNota(materiaId, valor);
    res.json({ status: 'success', data: nota, message: 'Nota asignada correctamente' });
  } catch (err) {
    res.status(400).json({ status: 'error', data: null, message: err.message });
  }
};
