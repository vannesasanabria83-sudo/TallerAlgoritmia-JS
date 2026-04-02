// 8. Función Salario con horas extra [cite: 14, 15]
const calcularSalario = (horas, pagoHora) => {
  const LIMITE = 40;
  const EXTRA_FACTOR = 1.5;
  if (horas <= LIMITE) return horas * pagoHora;
  return (LIMITE * pagoHora) + ((horas - LIMITE) * pagoHora * EXTRA_FACTOR);
};

// 19. Árabes a Romanos (Simplificado para I, V, X, L, C, D, M) [cite: 24]
const aRomano = (num) => {
  const valores = [
    { v: 1000, s: 'M' }, { v: 500, s: 'D' }, { v: 100, s: 'C' },
    { v: 50, s: 'L' }, { v: 10, s: 'X' }, { v: 5, s: 'V' }, { v: 1, s: 'I' }
  ];
  let res = '';
  for (const { v, s } of valores) {
    while (num >= v) {
      res += s;
      num -= v;
    }
  }
  return res;
};