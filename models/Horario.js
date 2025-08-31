const { DataTypes, Model } = require('sequelize');
const sequelize = require('./index');
const Materia = require('./Materia');

class Horario extends Model {}

Horario.init({
  dia: { type: DataTypes.STRING, allowNull: false },
  inicio: { type: DataTypes.STRING, allowNull: false },
  fin: { type: DataTypes.STRING, allowNull: false },
  aula: { type: DataTypes.STRING, allowNull: true }
}, {
  sequelize,
  modelName: 'Horario'
});

Horario.belongsTo(Materia, { foreignKey: 'materiaId' });
Materia.hasMany(Horario, { foreignKey: 'materiaId' });

module.exports = Horario;
