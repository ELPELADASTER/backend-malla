// Middleware para validar estados permitidos
targetEstados = ['pendiente', 'cursando', 'regular', 'aprobada'];

module.exports = (req, res, next) => {
  const { nuevoEstado } = req.body;
  if (nuevoEstado && !targetEstados.includes(nuevoEstado)) {
    return res.status(400).json({ error: 'Estado no válido' });
  }
  next();
};
