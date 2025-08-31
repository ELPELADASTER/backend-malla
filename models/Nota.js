const { DataTypes, Model } = require('sequelize');
const sequelize = require('./index');
const Materia = require('./Materia');

class Nota extends Model {}

Nota.init({
  nota: { type: DataTypes.INTEGER, allowNull: true, validate: { min: 6, max: 10 } }
}, {
  sequelize,
  modelName: 'Nota'
});

Nota.belongsTo(Materia, { foreignKey: 'materiaId', as: 'Materia' });
Materia.hasOne(Nota, { foreignKey: 'materiaId', as: 'Nota' });

module.exports = Nota;
