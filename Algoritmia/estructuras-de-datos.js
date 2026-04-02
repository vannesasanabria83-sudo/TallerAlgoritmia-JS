// 13. Número de elementos positivos en una tabla [cite: 20]
const contarPositivos = (lista) => lista.filter(n => n > 0).length;

// 14. Rellenar matriz identidad 4x4 [cite: 21]
const generarIdentidad4x4 = () => 
  Array.from({ length: 4 }, (_, i) => 
    Array.from({ length: 4 }, (_, j) => (i === j ? 1 : 0))
  );

// 15. Suma diagonal principal matriz 4x4 [cite: 22]
const sumaDiagonal = (matriz) => matriz.reduce((acc, fila, i) => acc + fila[i], 0);

// 16. Mayor valor de una lista L de N elementos [cite: 22]
const encontrarMayorLista = (lista) => Math.max(...lista);

// 17. Calificaciones: media y diferencia [cite: 22]
const analizarEstudiantes = (estudiantes) => {
  const media = estudiantes.reduce((acc, e) => acc + e.nota, 0) / estudiantes.length;
  return estudiantes.map(e => ({
    ...e,
    mediaGeneral: media,
    diferencia: e.nota - media
  }));
};