const { switchView, getBotResponse } = require('./fan-app.js');

describe('Fan App Logic Tests', () => {
    describe('Bot Responses', () => {
        test('Should return route info for restroom query', () => {
            const response = getBotResponse('Where is the nearest restroom?');
            expect(response).toMatch(/East Restrooms on Level 1 have zero wait time/);
        });

        test('Should return food info for vegan query', () => {
            const response = getBotResponse('I want vegan food');
            expect(response).toMatch(/Green Bowl at Section 112/);
        });

        test('Should return issue reporting info for issue query', () => {
            const response = getBotResponse('There is an issue here');
            expect(response).toMatch(/custodial staff/);
        });

        test('Should return generic but aligned response for unknown query', () => {
            const response = getBotResponse('Hello');
            expect(response).toMatch(/analyzing the crowd flow and telemetry data/);
        });
    });

    describe('switchView UI Tests', () => {
        beforeEach(() => {
            document.body.innerHTML = `
                <div class="nav-btn" data-target="home"></div>
                <div class="nav-btn active" data-target="map"></div>
                <div id="view-home" class="app-view"></div>
                <div id="view-map" class="app-view active"></div>
            `;
        });

        test('Should switch active view to home', () => {
            switchView('home');
            expect(document.querySelector('.nav-btn[data-target="home"]').classList.contains('active')).toBe(true);
            expect(document.querySelector('#view-home').classList.contains('active')).toBe(true);
            
            expect(document.querySelector('.nav-btn[data-target="map"]').classList.contains('active')).toBe(false);
            expect(document.querySelector('#view-map').classList.contains('active')).toBe(false);
        });
    });
});
