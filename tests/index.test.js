const { capitalize, reverseString, calculator, caesarCipher, analyzeArray } = require('../src/index');

describe('capitalize', () => {
  test('capitalizes first letter', () => {
    expect(capitalize('hello')).toBe('Hello');
  });

  test('returns empty string when given empty', () => {
    expect(capitalize('')).toBe('');
  });

  test('throws on non-string', () => {
    expect(() => capitalize(123)).toThrow(TypeError);
  });
});

describe('reverseString', () => {
  test('reverses string', () => {
    expect(reverseString('abc')).toBe('cba');
  });

  test('handles empty', () => {
    expect(reverseString('')).toBe('');
  });

  test('throws on non-string', () => {
    expect(() => reverseString(null)).toThrow(TypeError);
  });
  
  test('reverses strings with emoji and surrogate pairs', () => {
    // This is an advanced edge case — proper reversal must keep emoji intact
    expect(reverseString('a💖b')).toBe('b💖a');
  });
});

describe('calculator', () => {
  test('add works', () => expect(calculator.add(2,3)).toBe(5));
  test('subtract works', () => expect(calculator.subtract(5,3)).toBe(2));
  test('multiply works', () => expect(calculator.multiply(2,3)).toBe(6));
  test('divide works', () => expect(calculator.divide(6,3)).toBe(2));
  test('divide by zero throws', () => expect(() => calculator.divide(1,0)).toThrow('Division by zero'));
});

describe('caesarCipher', () => {
  test('shifts lowercase', () => expect(caesarCipher('abc', 1)).toBe('bcd'));
  test('wraps z to a', () => expect(caesarCipher('xyz', 3)).toBe('abc'));
  test('preserves case and punctuation', () => expect(caesarCipher('Hello, World!', 5)).toBe('Mjqqt, Btwqi!'));
  test('negative shift works', () => expect(caesarCipher('abc', -1)).toBe('zab'));
  test('large shifts wrap correctly (shift > 26)', () => {
    expect(caesarCipher('abc', 27)).toBe('bcd');
    expect(caesarCipher('ABC', 52)).toBe('ABC');
  });
  test('non-integer shift throws', () => {
    expect(() => caesarCipher('abc', 1.5)).toThrow(TypeError);
  });
});

describe('analyzeArray', () => {
  test('analyzes array of numbers', () => {
    expect(analyzeArray([1,2,3,4,5])).toEqual({ average: 3, min: 1, max: 5, length: 5 });
  });
  test('handles one element', () => {
    expect(analyzeArray([7])).toEqual({ average: 7, min: 7, max: 7, length: 1 });
  });
  test('throws on non-array', () => expect(() => analyzeArray('not')).toThrow(TypeError));
  test('empty array returns nulls and length 0', () => {
    expect(analyzeArray([])).toEqual({ average: null, min: null, max: null, length: 0 });
  });
  test('array may contain number-like strings', () => {
    const res = analyzeArray(["2", 3, "4"]);
    // check keys and numeric results
    expect(Object.keys(res)).toContain('average');
    expect(res).toEqual({ average: 3, min: 2, max: 4, length: 3 });
  });
  test('throws if array has non-numeric values', () => {
    expect(() => analyzeArray([1, 'a', 3])).toThrow(TypeError);
  });
});
