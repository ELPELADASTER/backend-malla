// Middleware para validar notas entre 6 y 10
module.exports = (req, res, next) => {
  const { valor } = req.body;
  if (valor !== undefined && (isNaN(valor) || valor < 6 || valor > 10)) {
    return res.status(400).json({ error: 'La nota debe estar entre 6 y 10' });
  }
  next();
};
