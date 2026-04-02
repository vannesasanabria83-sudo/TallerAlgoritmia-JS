// 1. Media de tres números [cite: 4]
const calcularMedia = (a, b, c) => (a + b + c) / 3;

// 2. Factorial entre 100 y 1,000,000 (Recursivo con BigInt por el tamaño) [cite: 5]
const factorial = (n) => {
  if (n < 100 || n > 1000000) return "Fuera de rango";
  let res = BigInt(1);
  for (let i = BigInt(2); i <= BigInt(n); i++) res *= i;
  return res;
};

// 4. Mayor de dos números enteros [cite: 7]
const obtenerMayor = (a, b) => Math.max(a, b);

// 5. Potencia X^n [cite: 8]
const potencia = (x, n) => x ** n;

// 9. Validación de carácter dígito (0-9) [cite: 16]
const esDigito = (char) => /^\d$/.test(char);

// 10. Valor absoluto [cite: 17]
const valorAbsoluto = (n) => Math.abs(n);