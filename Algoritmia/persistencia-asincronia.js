// 22. Definición de estructura de Agenda (Object Factory) [cite: 27]
const crearContacto = (nombre, ciudad, codigoPostal, telefono, edad) => ({
  nombre, ciudad, codigoPostal, telefono, edad
});

let archivoAgenda = []; // Simula el archivo secuencial

// 23. Leer e imprimir registros [cite: 34]
const imprimirAgenda = () => {
  console.table(archivoAgenda);
};

// 24. Copiar agenda secuencial a archivo directo [cite: 35]
// En JS un Map simula acceso directo por índice o clave
const copiarADirecto = (agendaSecuencial) => {
  const directoAgenda = new Map();
  agendaSecuencial.forEach((reg, index) => directoAgenda.set(index, reg));
  return directoAgenda;
};

// 25. Modificar registro por teclado (Simulado con parámetros) [cite: 36]
const modificarRegistro = (indice, nuevosDatos) => {
  if (archivoAgenda[indice]) {
    archivoAgenda[indice] = { ...archivoAgenda[indice], ...nuevosDatos };
  }
};