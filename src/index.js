function capitalize(str) {
  if (typeof str !== 'string') throw new TypeError('Input must be a string');
  if (str.length === 0) return '';
  return str[0].toUpperCase() + str.slice(1);
}

function reverseString(str) {
  if (typeof str !== 'string') throw new TypeError('Input must be a string');
  // Use Array.from to properly handle unicode code points (emoji, surrogate pairs)
  return Array.from(str).reverse().join('');
}

const calculator = {
  add: (a, b) => a + b,
  subtract: (a, b) => a - b,
  multiply: (a, b) => a * b,
  divide: (a, b) => {
    if (b === 0) throw new Error('Division by zero');
    return a / b;
  }
};

function caesarCipher(str, shift) {
  if (typeof str !== 'string') throw new TypeError('First arg must be string');
  if (!Number.isInteger(shift)) throw new TypeError('Shift must be integer');
  const aCode = 'a'.charCodeAt(0);
  const ACode = 'A'.charCodeAt(0);
  const ZCode = 'Z'.charCodeAt(0);
  const zCode = 'z'.charCodeAt(0);
  const mod = (n, m) => ((n % m) + m) % m;
  let out = '';
  for (const ch of str) {
    const code = ch.charCodeAt(0);
    if (code >= ACode && code <= ZCode) {
      const shifted = ACode + mod(code - ACode + shift, 26);
      out += String.fromCharCode(shifted);
    } else if (code >= aCode && code <= zCode) {
      const shifted = aCode + mod(code - aCode + shift, 26);
      out += String.fromCharCode(shifted);
    } else {
      out += ch;
    }
  }
  return out;
}

function analyzeArray(arr) {
  if (!Array.isArray(arr)) throw new TypeError('Input must be an array');
  if (arr.length === 0) return { average: null, min: null, max: null, length: 0 };
  const numbers = arr.map(n => Number(n));
  if (numbers.some(n => Number.isNaN(n))) throw new TypeError('Array must contain numbers');
  const length = numbers.length;
  const sum = numbers.reduce((s, x) => s + x, 0);
  const average = sum / length;
  const min = Math.min(...numbers);
  const max = Math.max(...numbers);
  return { average, min, max, length };
}

module.exports = { capitalize, reverseString, calculator, caesarCipher, analyzeArray };
