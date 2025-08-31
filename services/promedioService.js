// Calcula el promedio de materias aprobadas con nota
const { Materia, Nota } = require('../models/associations');

async function calcularPromedio() {
  const materiasAprobadas = await Materia.findAll({ where: { estado: 'aprobada' } });
  const notas = await Promise.all(materiasAprobadas.map(async m => {
    const nota = await Nota.findOne({ where: { materiaId: m.id } });
    return nota && nota.nota ? nota.nota : null;
  }));
  const notasValidas = notas.filter(n => n !== null);
  if (notasValidas.length === 0) return null;
  const suma = notasValidas.reduce((a, b) => a + b, 0);
  return suma / notasValidas.length;
}

module.exports = { calcularPromedio };
