const capitalize = require('./capatalize');

test('it should return first string capitalized', () => {
    expect(capitalize('evans')).toBe('Evans');
})