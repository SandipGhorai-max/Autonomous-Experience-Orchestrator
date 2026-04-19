const { validateActionToggle } = require('./app.js');

describe('App Logic Tests', () => {
    describe('validateActionToggle', () => {
        test('Should return ENGAGED message when checked', () => {
            const result = validateActionToggle('Divert Traffic', true);
            expect(result).toMatch(/ENGAGED/);
            expect(result).toMatch(/Divert Traffic/);
        });

        test('Should return DISENGAGED message when unchecked', () => {
            const result = validateActionToggle('Dynamic Signage Update', false);
            expect(result).toMatch(/DISENGAGED/);
            expect(result).toMatch(/Dynamic Signage Update/);
        });
    });
});
