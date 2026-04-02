// 18. Contar ocurrencias de 'a', 'an', 'and' [cite: 23]
const contarPalabrasClave = (texto) => {
  const palabras = texto.toLowerCase().split(/\W+/);
  return {
    a: palabras.filter(p => p === 'a').length,
    an: palabras.filter(p => p === 'an').length,
    and: palabras.filter(p => p === 'and').length
  };
};

// 20. Convertir cadena a mayúsculas y minúsculas [cite: 25]
const convertirMayus = (str) => str.toUpperCase();
const convertirMinus = (str) => str.toLowerCase();

// 21. Función Palíndromo [cite: 26]
const esPalindromo = (str) => {
  const procesada = str.toLowerCase().replace(/[\W_]/g, '');
  return procesada === procesada.split('').reverse().join('');
};