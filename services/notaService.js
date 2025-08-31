// Asigna nota solo si la materia está aprobada
const { Materia, Nota } = require('../models/associations');

async function asignarNota(materiaId, valor) {
  const materia = await Materia.findByPk(materiaId);
  if (!materia || materia.estado !== 'aprobada') {
    throw new Error('Solo se puede asignar nota a materias aprobadas');
  }
  let nota = await Nota.findOne({ where: { materiaId } });
  if (!nota) {
    nota = await Nota.create({ materiaId, nota: valor });
  } else {
    nota.nota = valor;
    await nota.save();
  }
  return nota;
}

module.exports = { asignarNota };
