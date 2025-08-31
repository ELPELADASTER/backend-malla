const { DataTypes, Model } = require('sequelize');
const sequelize = require('./index');

class Correlativa extends Model {}

Correlativa.init({
  tipo: { type: DataTypes.ENUM('regular', 'aprobada'), allowNull: false }
}, {
  sequelize,
  modelName: 'Correlativa'
});

module.exports = Correlativa;
