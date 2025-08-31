// Lista materias cursando y permite asignar día/hora
const { Materia, Horario } = require('../models/associations');

async function listarMateriasCursando() {
  return Materia.findAll({ where: { estado: 'cursando' }, include: Horario });
}

async function asignarHorario(materiaId, dia, inicio, fin, aula) {
  const materia = await Materia.findByPk(materiaId);
  if (!materia || materia.estado !== 'cursando') {
    throw new Error('Solo se puede asignar horario a materias en estado cursando');
  }
  return Horario.create({ materiaId, dia, inicio, fin, aula });
}

module.exports = { listarMateriasCursando, asignarHorario };
