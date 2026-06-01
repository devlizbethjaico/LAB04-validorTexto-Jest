
const saludar = (nombre) => {
  if (!nombre || nombre.trim() === '') {
    return 'Hola, visitante';
  }
  return `Hola, ${nombre}`;
};

const esEmailValido = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

const contarPalabras = (texto) => {
  if (!texto || texto.trim() === '') return 0;
  return texto.trim().split(/\s+/).length;
};

const aMayusculas = (texto) => texto.toUpperCase();

module.exports = {
  saludar,
  esEmailValido,
  contarPalabras,
  aMayusculas
};