const { Horario } = require('../models/associations');
exports.eliminarHorario = async (req, res) => {
  const { materiaId, dia } = req.body;
  try {
    const deleted = await Horario.destroy({ where: { materiaId, dia } });
    if (deleted) {
      res.json({ status: 'success', message: 'Horario eliminado correctamente' });
    } else {
      res.status(404).json({ status: 'error', message: 'Horario no encontrado' });
    }
  } catch (err) {
    res.status(500).json({ status: 'error', message: err.message });
  }
};
const { listarMateriasCursando, asignarHorario } = require('../services/horarioService');


exports.listarHorarios = async (req, res) => {
  try {
    const materias = await listarMateriasCursando();
    res.json({ status: 'success', data: materias, message: 'Horarios listados correctamente' });
  } catch (err) {
    res.status(500).json({ status: 'error', data: null, message: err.message });
  }
};


exports.crearHorario = async (req, res) => {
  const { materiaId, dia, inicio, fin, aula } = req.body;
  try {
    const horario = await asignarHorario(materiaId, dia, inicio, fin, aula);
    res.json({ status: 'success', data: horario, message: 'Horario asignado correctamente' });
  } catch (err) {
    res.status(400).json({ status: 'error', data: null, message: err.message });
  }
};
