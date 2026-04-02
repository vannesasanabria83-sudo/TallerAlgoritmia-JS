// 6. Procedimiento de visualización de fecha dd/mm/aa [cite: 9]
const formatearFecha = (d, m, a) => {
  const anioCorto = a.toString().slice(-2);
  console.log(`${d}/${m}/${anioCorto}`);
};

// 12. Validar si una fecha es válida [cite: 19]
const esFechaValida = (d, m, a) => {
  const fecha = new Date(a, m - 1, d);
  return fecha.getFullYear() === a && fecha.getMonth() === m - 1 && fecha.getDate() === d;
};