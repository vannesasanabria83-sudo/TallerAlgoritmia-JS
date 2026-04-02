// 3. MCD de cuatro números basado en mcd de dos [cite: 6]
const mcdDos = (a, b) => (b === 0 ? a : mcdDos(b, a % b));
const mcdCuatro = (a, b, c, d) => mcdDos(mcdDos(a, b), mcdDos(c, d));

// 7. Conversión Polares (r, theta) a Cartesianas (x, y) [cite: 10, 11, 13]
const polaresACartesianas = (r, theta) => {
  const x = r * Math.cos(theta);
  const y = r * Math.sin(theta);
  return { x, y };
};

// 11. División entera y resto usando solo suma/resta [cite: 18]
const divisionLenta = (dividendo, divisor) => {
  let cociente = 0;
  let resto = dividendo;
  while (resto >= divisor) {
    resto -= divisor;
    cociente++;
  }
  return { cociente, resto };
};