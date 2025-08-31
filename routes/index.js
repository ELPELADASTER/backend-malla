const express = require('express');
const router = express.Router();


const mallaController = require('../controllers/mallaController');
const materiaController = require('../controllers/materiaController');
const estadisticasController = require('../controllers/estadisticasController');
const notaController = require('../controllers/notaController');
const horarioController = require('../controllers/horarioController');
const planController = require('../controllers/planController');

const validarEstado = require('../middlewares/validarEstado');
const validarNota = require('../middlewares/validarNota');
const validarHorario = require('../middlewares/validarHorario');

router.get('/malla', mallaController.listarMalla);
router.post('/materias/:id/estado', validarEstado, materiaController.cambiarEstado);
router.get('/estadisticas/resumen', estadisticasController.resumen);
router.get('/notas', notaController.listarNotas);
router.post('/notas', validarNota, notaController.asignarNota);
router.get('/notas/promedio', notaController.promedio);
router.get('/horarios', horarioController.listarHorarios);
router.post('/horarios', validarHorario, horarioController.crearHorario);
router.delete('/horarios', horarioController.eliminarHorario);
router.post('/plan/import', planController.importarPlan);

module.exports = router;
