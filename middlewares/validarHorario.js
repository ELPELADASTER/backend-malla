// Middleware para validar formato de día y hora
const diasValidos = ['lunes','martes','miércoles','jueves','viernes','sábado'];

module.exports = (req, res, next) => {
  const { dia, inicio, fin } = req.body;
  if (dia && !diasValidos.includes(dia.toLowerCase())) {
    return res.status(400).json({ error: 'Día no válido' });
  }
  const horaRegex = /^([01]?\d|2[0-3]):[0-5]\d$/;
  if (inicio && !horaRegex.test(inicio)) {
    return res.status(400).json({ error: 'Hora de inicio debe estar en formato HH:mm' });
  }
  if (fin && !horaRegex.test(fin)) {
    return res.status(400).json({ error: 'Hora de fin debe estar en formato HH:mm' });
  }
  next();
};
