const express = require('express');
const app = express();
const PORT = process.env.PORT || 5000;
const sequelize = require('./models');
const cargarMateriasDesdeJSON = require('./models/cargarMaterias');
require('./models/associations');

app.use(express.json());
const cors = require('cors');
app.use(cors({
  origin: 'http://localhost:3000'
}));

// Rutas principales
const apiRouter = require('./routes');
app.use('/api', apiRouter);

// Middleware global de manejo de errores
const errorHandler = require('./middlewares/errorHandler');
app.use(errorHandler);

app.get('/', (req, res) => {
  res.send('API de Malla - Backend funcionando');
});

// Sincronizar DB y cargar datos si es necesario
const { Materia } = require('./models/associations');
sequelize.sync({ force: false }).then(async () => {
  const count = await Materia.count();
  if (count === 0) {
    await cargarMateriasDesdeJSON();
    console.log('Materias cargadas desde JSON');
  } else {
    console.log('Materias ya existen en la base de datos');
  }
  app.listen(PORT, () => {
    console.log(`Servidor escuchando en puerto ${PORT}`);
  });
});
