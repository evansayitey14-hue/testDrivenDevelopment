const Calculator = require('./calculator');
let calculate = new Calculator()
test('perform operations', () => {
    expect(calculate.add(5,5)).toBe(10);
    expect(calculate.subtract(5,5)).toBe(0);
    expect(calculate.multiply(5,5)).toBe(25);
    expect(calculate.divide(6,3)).toBe(2);
})