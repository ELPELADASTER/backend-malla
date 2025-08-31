const { Materia } = require('../models/associations');

exports.resumen = async (req, res) => {
  try {
    const materias = await Materia.findAll();
    const resumen = {};
    materias.forEach(m => {
      if (!resumen[m.anio]) resumen[m.anio] = { pendiente: 0, cursando: 0, regular: 0, aprobada: 0 };
      resumen[m.anio][m.estado]++;
    });
    res.json({ status: 'success', data: resumen, message: 'Resumen de materias por año y estado' });
  } catch (err) {
    res.status(500).json({ status: 'error', data: null, message: err.message });
  }
};
