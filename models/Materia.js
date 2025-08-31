const { DataTypes, Model } = require('sequelize');
const sequelize = require('./index');

class Materia extends Model {}

Materia.init({
  nombre: { type: DataTypes.STRING, allowNull: false },
  anio: { type: DataTypes.INTEGER, allowNull: false },
  estado: { type: DataTypes.ENUM('pendiente', 'cursando', 'regular', 'aprobada'), defaultValue: 'pendiente' }
}, {
  sequelize,
  modelName: 'Materia'
});

module.exports = Materia;
