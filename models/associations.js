const Materia = require('./Materia');
const Correlativa = require('./Correlativa');

// Una correlativa relaciona dos materias: materiaOrigen depende de materiaDestino
Correlativa.belongsTo(Materia, { as: 'materiaOrigen', foreignKey: 'materiaOrigenId' });
Correlativa.belongsTo(Materia, { as: 'materiaDestino', foreignKey: 'materiaDestinoId' });
Materia.hasMany(Correlativa, { as: 'correlativasOrigen', foreignKey: 'materiaOrigenId' });
Materia.hasMany(Correlativa, { as: 'correlativasDestino', foreignKey: 'materiaDestinoId' });

module.exports = {
  Materia,
  Correlativa,
  Nota: require('./Nota'),
  Horario: require('./Horario')
};
