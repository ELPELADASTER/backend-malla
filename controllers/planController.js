const cargarMateriasDesdeJSON = require('../models/cargarMaterias');
const sequelize = require('../models');

exports.importarPlan = async (req, res) => {
  try {
    await sequelize.sync({ force: true });
    await cargarMateriasDesdeJSON();
    res.json({ status: 'success', data: null, message: 'Plan importado correctamente' });
  } catch (err) {
    res.status(400).json({ status: 'error', data: null, message: err.message });
  }
};
