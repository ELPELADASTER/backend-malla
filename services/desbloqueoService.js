// Verifica si una materia está habilitada para cursar o rendir según correlativas
const { Materia, Correlativa } = require('../models/associations');

// Calcula el desbloqueo de una materia según el estado actual de todas las materias
async function materiaDesbloqueada(materiaId) {
  // Obtener todas las materias y correlativas de una sola vez para eficiencia
  const [todasMaterias, todasCorrelativas] = await Promise.all([
    Materia.findAll(),
    Correlativa.findAll()
  ]);
  const materiasMap = new Map(todasMaterias.map(m => [m.id, m]));
  const correlativas = todasCorrelativas.filter(c => c.materiaOrigenId === materiaId);
  for (const corr of correlativas) {
    const matDestino = materiasMap.get(corr.materiaDestinoId);
    if (!matDestino) return false;
    if (corr.tipo === 'regular' && matDestino.estado !== 'regular' && matDestino.estado !== 'aprobada') {
      return false;
    }
    if (corr.tipo === 'aprobada' && matDestino.estado !== 'aprobada') {
      return false;
    }
  }
  return true;
}

module.exports = { materiaDesbloqueada };
