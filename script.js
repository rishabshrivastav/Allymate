let userName = '';

const welcomeScreen = document.getElementById('welcome-screen');
const chatContainer = document.getElementById('chat-container');
const nicknameInput = document.getElementById('nickname-input');
const startChatBtn = document.getElementById('start-chat-btn');
const chatWindow = document.getElementById('chat-window');
const messageInput = document.getElementById('message-input');
const sendBtn = document.getElementById('send-btn');

startChatBtn.addEventListener('click', startChat);
nicknameInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') startChat();
});

function startChat() {
    userName = nicknameInput.value.trim() || 'friend';
    welcomeScreen.classList.add('hidden');
    chatContainer.classList.remove('hidden');
    
    setTimeout(() => {
        const greeting = userName !== 'friend' 
            ? `Hi ${userName}! I'm so glad you're here. 💙` 
            : `Hi there! I'm so glad you're here. 💙`;
        addAllyMessage(greeting);
    }, 500);
    
    messageInput.focus();
}

sendBtn.addEventListener('click', sendMessage);
messageInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') sendMessage();
});

async function sendMessage() {
    const text = messageInput.value.trim();
    if (!text) return;
    
    addUserMessage(text);
    messageInput.value = '';
    messageInput.disabled = true;
    sendBtn.disabled = true;
    
    setTimeout(() => {
        showTypingIndicator();
    }, 300);
    
    try {
        const response = await fetch('/api/chat', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                message: text,
                userName: userName
            })
        });
        
        if (!response.ok) {
            throw new Error('Failed to get response');
        }
        
        const data = await response.json();
        
        removeTypingIndicator();
        addAllyMessage(data.reply);
        
    } catch (error) {
        console.error('Error:', error);
        removeTypingIndicator();
        addAllyMessage("I'm having trouble connecting right now. Please try again in a moment. 💙");
    } finally {
        messageInput.disabled = false;
        sendBtn.disabled = false;
        messageInput.focus();
    }
}

function addUserMessage(text) {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message user';
    messageDiv.innerHTML = `<div class="message-bubble">${escapeHtml(text)}</div>`;
    chatWindow.appendChild(messageDiv);
    scrollToBottom();
}

function addAllyMessage(text) {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message ally';
    messageDiv.innerHTML = `<div class="message-bubble">${escapeHtml(text)}</div>`;
    chatWindow.appendChild(messageDiv);
    scrollToBottom();
}

function showTypingIndicator() {
    const typingDiv = document.createElement('div');
    typingDiv.className = 'message ally';
    typingDiv.id = 'typing-indicator';
    typingDiv.innerHTML = `
        <div class="typing-indicator">
            <span></span>
            <span></span>
            <span></span>
        </div>
    `;
    chatWindow.appendChild(typingDiv);
    scrollToBottom();
}

function removeTypingIndicator() {
    const typingIndicator = document.getElementById('typing-indicator');
    if (typingIndicator) {
        typingIndicator.remove();
    }
}

function scrollToBottom() {
    chatWindow.scrollTop = chatWindow.scrollHeight;
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}
