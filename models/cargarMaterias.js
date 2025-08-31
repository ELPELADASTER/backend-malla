const fs = require('fs');
const path = require('path');
const sequelize = require('./index');
const { Materia, Correlativa } = require('./associations');


// Función para detectar ciclos en el grafo de correlativas
function tieneCiclo(grafo) {
  const visitado = new Set();
  const enStack = new Set();

  function dfs(nodo) {
    if (enStack.has(nodo)) return true; // ciclo detectado
    if (visitado.has(nodo)) return false;
    visitado.add(nodo);
    enStack.add(nodo);
    for (const vecino of grafo[nodo] || []) {
      if (dfs(vecino)) return true;
    }
    enStack.delete(nodo);
    return false;
  }

  for (const nodo in grafo) {
    if (dfs(nodo)) return true;
  }
  return false;
}

async function cargarMateriasDesdeJSON() {
  const jsonPath = path.join(__dirname, '../correlativas_plan2023.json');
  const data = JSON.parse(fs.readFileSync(jsonPath, 'utf-8'));

  // --- OBLIGATORIAS ---
  const materiasOblig = await Promise.all(data.materias_obligatorias.map(async (m) => {
    return Materia.create({ nombre: m.nombre, anio: m.anio });
  }));

  // Grafo y validación de ciclos para obligatorias
  const grafoOblig = {};
  for (let i = 0; i < data.materias_obligatorias.length; i++) {
    grafoOblig[i] = [];
    const mat = data.materias_obligatorias[i];
    for (const idx of mat.regulares) grafoOblig[i].push(idx - 1);
    for (const idx of mat.aprobadas) grafoOblig[i].push(idx - 1);
  }
  if (tieneCiclo(grafoOblig)) {
    throw new Error('¡Error: Se detectó un ciclo en las correlativas obligatorias!');
  }

  // Cargar correlativas obligatorias
  for (let i = 0; i < data.materias_obligatorias.length; i++) {
    const mat = data.materias_obligatorias[i];
    for (const idx of mat.regulares) {
      await Correlativa.create({
        materiaOrigenId: materiasOblig[i].id,
        materiaDestinoId: materiasOblig[idx - 1].id,
        tipo: 'regular'
      });
    }
    for (const idx of mat.aprobadas) {
      await Correlativa.create({
        materiaOrigenId: materiasOblig[i].id,
        materiaDestinoId: materiasOblig[idx - 1].id,
        tipo: 'aprobada'
      });
    }
  }

  // --- ELECTIVAS ---
  // Las electivas pueden depender de obligatorias y de otras electivas
  // Creamos las electivas después de las obligatorias
  const offset = materiasOblig.length;
  const materiasElect = await Promise.all(data.electivas.map(async (m) => {
    return Materia.create({ nombre: m.nombre, anio: m.anio });
  }));

  // Grafo y validación de ciclos para electivas (incluyendo dependencias a obligatorias)
  // Usamos un grafo combinado: obligatorias + electivas
  const grafoTotal = { ...grafoOblig };
  for (let i = 0; i < data.electivas.length; i++) {
    const mat = data.electivas[i];
    const idxElect = offset + i;
    grafoTotal[idxElect] = [];
    for (const idx of mat.regulares) grafoTotal[idxElect].push(idx - 1);
    for (const idx of mat.aprobadas) grafoTotal[idxElect].push(idx - 1);
  }
  if (tieneCiclo(grafoTotal)) {
    throw new Error('¡Error: Se detectó un ciclo en las correlativas (obligatorias + electivas)!');
  }

  // Cargar correlativas electivas
  for (let i = 0; i < data.electivas.length; i++) {
    const mat = data.electivas[i];
    const materiaElectId = materiasElect[i].id;
    for (const idx of mat.regulares) {
      // idx puede ser obligatoria o electiva
      const destinoId = idx - 1 < offset ? materiasOblig[idx - 1].id : materiasElect[idx - 1 - offset].id;
      await Correlativa.create({
        materiaOrigenId: materiaElectId,
        materiaDestinoId: destinoId,
        tipo: 'regular'
      });
    }
    for (const idx of mat.aprobadas) {
      const destinoId = idx - 1 < offset ? materiasOblig[idx - 1].id : materiasElect[idx - 1 - offset].id;
      await Correlativa.create({
        materiaOrigenId: materiaElectId,
        materiaDestinoId: destinoId,
        tipo: 'aprobada'
      });
    }
  }
}

module.exports = cargarMateriasDesdeJSON;
