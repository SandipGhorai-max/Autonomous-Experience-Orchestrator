'use strict';

/**
 * Initializes the predictive congestion chart.
 */
function initChart() {
    const canvas = document.getElementById('predictiveChart');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    // Gradient for chart area
    let gradient = ctx.createLinearGradient(0, 0, 0, 200);
    gradient.addColorStop(0, 'rgba(56, 189, 248, 0.4)');
    gradient.addColorStop(1, 'rgba(56, 189, 248, 0.0)');

    if (typeof Chart !== 'undefined') {
        new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['Now', '+5m', '+10m', '+15m', '+20m', '+25m', '+30m', '+35m', '+40m', '+45m'],
                datasets: [
                    {
                        label: 'Predicted South Concourse Load (%)',
                        data: [40, 45, 55, 75, 88, 92, 85, 70, 50, 45],
                        borderColor: '#38bdf8',
                        backgroundColor: gradient,
                        borderWidth: 2,
                        fill: true,
                        tension: 0.4,
                        pointRadius: 3,
                        pointBackgroundColor: '#0f172a',
                        pointBorderColor: '#38bdf8'
                    },
                    {
                        label: 'Critical Threshold',
                        data: [85, 85, 85, 85, 85, 85, 85, 85, 85, 85],
                        borderColor: '#ef4444',
                        borderWidth: 1,
                        borderDash: [5, 5],
                        fill: false,
                        pointRadius: 0
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        labels: { color: '#94a3b8', font: { family: 'Outfit', size: 10 } }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 100,
                        grid: { color: 'rgba(255, 255, 255, 0.05)' },
                        ticks: { color: '#94a3b8' }
                    },
                    x: {
                        grid: { display: false },
                        ticks: { color: '#94a3b8' }
                    }
                }
            }
        });
    }
}

/**
 * Simulates AEO autonomous telemetry anomalies visually on the dashboard.
 */
function simulateTelemetry() {
    const capacityEl = document.querySelector('.icon-neon');
    if (!capacityEl) return;
    setInterval(() => {
        if(Math.random() > 0.7) {
            capacityEl.style.textShadow = '0 0 20px rgba(56, 189, 248, 0.8)';
            setTimeout(() => {
                if (capacityEl) capacityEl.style.textShadow = '0 0 10px rgba(56, 189, 248, 0.4)';
            }, 300);
        }
    }, 1000);
}

/**
 * Validates a toggle action for an autonomous protocol.
 * @param {string} actionName - Name of the action flipped.
 * @param {boolean} isChecked - The new state.
 * @returns {string} The result message.
 */
function validateActionToggle(actionName, isChecked) {
    return isChecked ? `Autonomous protocol [${actionName}] ENGAGED.` : `Autonomous protocol [${actionName}] DISENGAGED.`;
}

document.addEventListener('DOMContentLoaded', () => {
    initChart();
    simulateTelemetry();

    // Attach listeners to switches for alignment
    const switches = document.querySelectorAll('.action-item input[type="checkbox"]');
    switches.forEach(sw => {
        sw.addEventListener('change', (e) => {
            const actionName = e.target.closest('.action-item').querySelector('h4').textContent;
            console.log(validateActionToggle(actionName, e.target.checked));
        });
    });
});

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { initChart, simulateTelemetry, validateActionToggle };
}
