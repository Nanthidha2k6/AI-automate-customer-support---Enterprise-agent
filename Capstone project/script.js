const API_ENDPOINT = 'http://127.0.0.1:8000/ask';

function appendMessage(sender, text) {
    const messagesDiv = document.getElementById('messages');
    const msgDiv = document.createElement('div');
    msgDiv.className = message ${sender};
    msgDiv.textContent = text;
    messagesDiv.appendChild(msgDiv);
    messagesDiv.scrollTop = messagesDiv.scrollHeight;
}

async function sendMessage() {
    const inputField = document.getElementById('user-input');
    const query = inputField.value.trim();

    if (!query) return;

    // 1. Display user message and clear input
    appendMessage('user', query);
    inputField.value = '';

    // 2. Display 'thinking' message
    appendMessage('agent', '... Thinking ...');
    
    try {
        // 3. Send query to the FastAPI backend
        const response = await fetch(API_ENDPOINT, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ query: query })
        });

        const data = await response.json();
        
        // 4. Remove 'thinking' message
        const messagesDiv = document.getElementById('messages');
        messagesDiv.lastElementChild.remove();
        
        // 5. Display AI response
        if (data.answer) {
            appendMessage('agent', data.answer);
        } else {
            appendMessage('agent', 'Sorry, I encountered an error. Please try again.');
        }

    } catch (error) {
        console.error('Error:', error);
        // Remove thinking message and show network error
        const messagesDiv = document.getElementById('messages');
        messagesDiv.lastElementChild.remove();
        appendMessage('agent', 'Network error. Could not connect to the server. Ensure the Python backend is running.');
    }
}