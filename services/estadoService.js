// Cambia el estado de una materia y crea nota u horario según corresponda
const { Materia, Nota, Horario } = require('../models/associations');

async function cambiarEstado(materiaId, nuevoEstado, extra = {}) {
  const materia = await Materia.findByPk(materiaId);
  if (!materia) throw new Error('Materia no encontrada');

  // Permitir cambiar a cualquier estado si la materia está desbloqueada
  // (la lógica de desbloqueo ya se valida en el frontend y backend)
  if (materia.estado === nuevoEstado) {
    throw new Error('La materia ya está en ese estado');
  }

  materia.estado = nuevoEstado;
  await materia.save();

  if (nuevoEstado === 'aprobada') {
    // Crear nota en blanco
    await Nota.create({ materiaId: materia.id, nota: null });
  }
  if (nuevoEstado === 'cursando') {
    // Crear horario si se pasa info
    if (extra.dia && extra.hora) {
      await Horario.create({ materiaId: materia.id, dia: extra.dia, hora: extra.hora });
    }
  }
  // Volver a consultar la materia actualizada
  const materiaActualizada = await Materia.findByPk(materiaId);
  return materiaActualizada;
}

module.exports = { cambiarEstado };
