document.addEventListener('DOMContentLoaded', () => {
    
    // --- Navigation Logic ---
    const navBtns = document.querySelectorAll('.nav-btn');
    const views = document.querySelectorAll('.app-view');

    function switchView(targetId) {
        // Update Buttons
        navBtns.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.target === targetId);
        });

        // Update Views
        views.forEach(view => {
            if (view.id === `view-${targetId}`) {
                view.classList.add('active');
            } else {
                view.classList.remove('active');
            }
        });
    }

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
    const alertBtn = alertBox.querySelector('.alert-action-btn');

    // Simulate an AI predictive alert arriving after 3 seconds
    setTimeout(() => {
        // Trigger alert animation
        alertBox.classList.remove('hidden');
        setTimeout(() => alertBox.classList.add('show'), 50);
        
        // Update badge
        badge.style.display = 'flex';
        badge.innerText = '2';
        badge.classList.add('pulse-badge');
    }, 3000);

    alertBtn.addEventListener('click', () => {
        alertBox.classList.remove('show');
        setTimeout(() => alertBox.classList.add('hidden'), 400);
        badge.innerText = '1';
        switchView('map');
    });


    // --- Assistant Chat Logic ---
    const chatArea = document.getElementById('chat-area');
    const inputField = document.getElementById('chat-input-box');
    const sendBtn = document.getElementById('send-msg-btn');
    const quickReplies = document.querySelectorAll('.quick-replies button');

    function addUserMessage(text) {
        const msgDiv = document.createElement('div');
        msgDiv.className = 'message user';
        msgDiv.innerText = text;
        
        // Insert before quick replies
        const qr = document.querySelector('.quick-replies');
        chatArea.insertBefore(msgDiv, qr);
        chatArea.scrollTop = chatArea.scrollHeight;
    }

    function addBotMessage(text) {
        const msgDiv = document.createElement('div');
        msgDiv.className = 'message bot glass-panel';
        msgDiv.innerText = text;
        
        const qr = document.querySelector('.quick-replies');
        chatArea.insertBefore(msgDiv, qr);
        chatArea.scrollTop = chatArea.scrollHeight;
    }

    function handleSend(text) {
        if(!text.trim()) return;
        
        addUserMessage(text);
        inputField.value = '';

        // Simulate Bot thinking and responding based on AEO context
        setTimeout(() => {
            let response = "I'm monitoring the crowd flow. Let me find the best option for you.";
            
            const lowerText = text.toLowerCase();
            if (lowerText.includes('restroom')) {
                response = "The East Restrooms on Level 1 have zero wait time. Selecting 'Navigate' will route you there avoiding the current congestion in the North concourse.";
            } else if (lowerText.includes('vegan')) {
                response = "Green Bowl at Section 112 has vegan options. Wait time is currently 5 minutes. Would you like me to order ahead?";
            } else if (lowerText.includes('issue')) {
                response = "I've alerted the custodial staff. They are dispatching a team to your specific sector now. Thank you for reporting.";
            }

            addBotMessage(response);
        }, 800);
    }

    sendBtn.addEventListener('click', () => handleSend(inputField.value));
    inputField.addEventListener('keypress', (e) => {
        if(e.key === 'Enter') handleSend(inputField.value);
    });

    quickReplies.forEach(btn => {
        btn.addEventListener('click', () => handleSend(btn.innerText));
    });
});
