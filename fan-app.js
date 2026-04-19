'use strict';

/**
 * Switches the active view in the application.
 * @param {string} targetId - The ID of the view to switch to (e.g., 'home', 'map').
 */
function switchView(targetId) {
    const navBtns = document.querySelectorAll('.nav-btn');
    const views = document.querySelectorAll('.app-view');

    navBtns.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.target === targetId);
    });

    views.forEach(view => {
        if (view.id === `view-${targetId}`) {
            view.classList.add('active');
        } else {
            view.classList.remove('active');
        }
    });
}

/**
 * Generates an automated response based on user input to demonstrate Autonomous Event Orchestration.
 * @param {string} text - The input text from the user.
 * @returns {string} - The bot's response.
 */
function getBotResponse(text) {
    const lowerText = text.toLowerCase();
    if (lowerText.includes('restroom')) {
        return "The East Restrooms on Level 1 have zero wait time. Selecting 'Navigate' will route you there avoiding the current congestion in the North concourse.";
    } else if (lowerText.includes('vegan')) {
        return "Green Bowl at Section 112 has vegan options. Wait time is currently 5 minutes. Would you like me to order ahead to reduce queue density?";
    } else if (lowerText.includes('issue')) {
        return "I've alerted the custodial staff. They are dispatching a team to your specific sector now. Thank you for reporting.";
    }
    return "I'm analyzing the crowd flow and telemetry data. Let me find the most optimal pathing and options for you.";
}

document.addEventListener('DOMContentLoaded', () => {
    // --- Navigation Logic ---
    const navBtns = document.querySelectorAll('.nav-btn');
    navBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            switchView(btn.dataset.target);
        });
    });

    // Make switchView globally accessible for inline onclicks
    window.switchView = switchView;

    // --- Mock AEO Real-time Telemetry & Dynamic Alerts ---
    const alertBox = document.getElementById('dynamic-alert');
    const badge = document.getElementById('notif-badge');
    const alertBtn = alertBox ? alertBox.querySelector('.alert-action-btn') : null;

    // Simulate an AI predictive alert arriving after 3 seconds
    setTimeout(() => {
        if (!alertBox || !badge) return;
        // Trigger alert animation
        alertBox.classList.remove('hidden');
        setTimeout(() => alertBox.classList.add('show'), 50);
        
        // Update badge
        badge.style.display = 'flex';
        badge.textContent = '2';
        badge.classList.add('pulse-badge');
    }, 3000);

    if (alertBtn) {
        alertBtn.addEventListener('click', () => {
            alertBox.classList.remove('show');
            setTimeout(() => alertBox.classList.add('hidden'), 400);
            badge.textContent = '1';
            switchView('map');
        });
    }

    // --- Assistant Chat Logic ---
    const chatArea = document.getElementById('chat-area');
    const inputField = document.getElementById('chat-input-box');
    const sendBtn = document.getElementById('send-msg-btn');
    const quickReplies = document.querySelectorAll('.quick-replies button');

    /**
     * Adds a user message to the chat.
     * @param {string} text - User's message text.
     */
    function addUserMessage(text) {
        if (!chatArea) return;
        const msgDiv = document.createElement('div');
        msgDiv.className = 'message user';
        msgDiv.textContent = text;
        
        const qr = document.querySelector('.quick-replies');
        chatArea.insertBefore(msgDiv, qr);
        chatArea.scrollTop = chatArea.scrollHeight;
    }

    /**
     * Adds a bot message to the chat.
     * @param {string} text - Bot's message text.
     */
    function addBotMessage(text) {
        if (!chatArea) return;
        const msgDiv = document.createElement('div');
        msgDiv.className = 'message bot glass-panel';
        msgDiv.textContent = text;
        
        const qr = document.querySelector('.quick-replies');
        chatArea.insertBefore(msgDiv, qr);
        chatArea.scrollTop = chatArea.scrollHeight;
    }

    /**
     * Handles sending a message.
     * @param {string} text - The message to send.
     */
    function handleSend(text) {
        if(!text.trim()) return;
        
        addUserMessage(text);
        if (inputField) inputField.value = '';

        // Simulate Bot thinking and responding based on AEO context
        setTimeout(() => {
            const response = getBotResponse(text);
            addBotMessage(response);
        }, 800);
    }

    if (sendBtn) sendBtn.addEventListener('click', () => handleSend(inputField.value));
    if (inputField) {
        inputField.addEventListener('keypress', (e) => {
            if(e.key === 'Enter') handleSend(inputField.value);
        });
    }

    quickReplies.forEach(btn => {
        btn.addEventListener('click', () => handleSend(btn.textContent));
    });
});

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { switchView, getBotResponse };
}
