/**
 * Customer-Vendor Chat Widget
 * Real-time messaging between customers and vendors
 */

class VendorChatWidget {
    constructor() {
        this.currentChat = null;
        this.vendorInfo = null;
        this.isOpen = false;
        this.pollingInterval = null;
    }

    // Initialize chat widget
    init(vendorId, vendorName) {
        this.vendorInfo = { id: vendorId, name: vendorName };
        this.createChatWidget();
        this.attachEventListeners();
    }

    createChatWidget() {
        const chatHTML = `
            <!-- Vendor Chat Widget -->
            <div id="vendor-chat-container" class="vendor-chat-container">
                <!-- Chat Button -->
                <button id="vendor-chat-toggle" class="vendor-chat-toggle" aria-label="Chat with vendor">
                    <i class="fa-solid fa-comments"></i>
                    <span class="chat-pulse"></span>
                </button>

                <!-- Chat Window -->
                <div id="vendor-chat-window" class="vendor-chat-window hidden">
                    <!-- Header -->
                    <div class="vendor-chat-header">
                        <div class="vendor-chat-header-content">
                            <div class="vendor-chat-avatar">
                                <i class="fa-solid fa-store"></i>
                            </div>
                            <div>
                                <h3 class="vendor-chat-title" id="vendor-chat-name">Chat with Vendor</h3>
                                <p class="vendor-chat-status">
                                    <span class="status-dot-vendor"></span> Available
                                </p>
                            </div>
                        </div>
                        <button id="vendor-chat-close" class="vendor-chat-close-btn">
                            <i class="fa-solid fa-xmark"></i>
                        </button>
                    </div>

                    <!-- Contact Form (shown before chat starts) -->
                    <div id="chat-contact-form" class="chat-contact-form">
                        <div class="chat-welcome">
                            <i class="fa-solid fa-hand-wave text-4xl text-brand-gold mb-3"></i>
                            <h4 class="text-lg font-bold text-gray-800 mb-2">Start a Conversation</h4>
                            <p class="text-sm text-gray-600 mb-6">Share your details to connect with this vendor</p>
                        </div>
                        <form id="chat-start-form" class="space-y-4">
                            <div>
                                <label class="block text-xs font-semibold text-gray-700 mb-1">Your Name *</label>
                                <input type="text" id="chat-customer-name" required
                                    class="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-brand-gold focus:outline-none transition-colors"
                                    placeholder="Enter your name">
                            </div>
                            <div>
                                <label class="block text-xs font-semibold text-gray-700 mb-1">Phone Number *</label>
                                <input type="tel" id="chat-customer-phone" required
                                    class="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-brand-gold focus:outline-none transition-colors"
                                    placeholder="+91 XXXXX XXXXX">
                            </div>
                            <div>
                                <label class="block text-xs font-semibold text-gray-700 mb-1">Initial Message</label>
                                <textarea id="chat-initial-message" rows="3"
                                    class="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-brand-gold focus:outline-none transition-colors resize-none"
                                    placeholder="Hi! I'm interested in your services..."></textarea>
                            </div>
                            <button type="submit"
                                class="w-full bg-gradient-to-r from-brand-gold to-yellow-500 text-white font-bold py-3 rounded-xl hover:shadow-lg hover:shadow-brand-gold/30 transition-all">
                                <i class="fa-solid fa-paper-plane mr-2"></i> Start Chat
                            </button>
                        </form>
                        <p class="text-xs text-gray-500 text-center mt-4">
                            <i class="fa-solid fa-lock mr-1"></i> Your information is secure
                        </p>
                    </div>

                    <!-- Messages Area (hidden initially) -->
                    <div id="vendor-chat-messages-container" class="hidden">
                        <div id="vendor-chat-messages" class="vendor-chat-messages">
                            <!-- Messages loaded here -->
                        </div>

                        <!-- Input Area -->
                        <div class="vendor-chat-input">
                            <input 
                                type="text" 
                                id="vendor-chat-input-field" 
                                placeholder="Type your message..." 
                                autocomplete="off"
                            />
                            <button id="vendor-chat-send" class="vendor-chat-send-btn">
                                <i class="fa-solid fa-paper-plane"></i>
                            </button>
                        </div>

                        <!-- WhatsApp Handoff -->
                        <div class="chat-handoff">
                            <a href="#" id="whatsapp-handoff" class="whatsapp-handoff-btn">
                                <i class="fa-brands fa-whatsapp mr-2"></i> Continue on WhatsApp
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Chat Widget Styles -->
            <style>
                .vendor-chat-container {
                    position: fixed;
                    bottom: 90px;
                    right: 20px;
                    z-index: 9998;
                    font-family: 'Plus Jakarta Sans', sans-serif;
                }

                .vendor-chat-toggle {
                    width: 60px;
                    height: 60px;
                    border-radius: 50%;
                    background: linear-gradient(135deg, #2e1065 0%, #4c1d95 100%);
                    border: none;
                    color: white;
                    font-size: 24px;
                    cursor: pointer;
                    box-shadow: 0 4px 20px rgba(46, 16, 101, 0.4);
                    transition: all 0.3s ease;
                    position: relative;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }

                .vendor-chat-toggle:hover {
                    transform: scale(1.1);
                    box-shadow: 0 6px 30px rgba(46, 16, 101, 0.6);
                }

                .chat-pulse {
                    position: absolute;
                    top: 8px;
                    right: 8px;
                    width: 12px;
                    height: 12px;
                    background: #22c55e;
                    border-radius: 50%;
                    border: 2px solid white;
                    animation: pulse-ring 2s infinite;
                }

                @keyframes pulse-ring {
                    0%, 100% { 
                        transform: scale(1);
                        opacity: 1;
                    }
                    50% { 
                        transform: scale(1.3);
                        opacity: 0.7;
                    }
                }

                .vendor-chat-window {
                    position: absolute;
                    bottom: 80px;
                    right: 0;
                    width: 380px;
                    max-width: calc(100vw - 40px);
                    height: 550px;
                    max-height: calc(100vh - 160px);
                    background: white;
                    border-radius: 20px;
                    box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
                    display: flex;
                    flex-direction: column;
                    overflow: hidden;
                    animation: slideUpChat 0.3s ease-out;
                }

                @keyframes slideUpChat {
                    from {
                        opacity: 0;
                        transform: translateY(20px) scale(0.95);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0) scale(1);
                    }
                }

                .vendor-chat-window.hidden {
                    display: none;
                }

                .vendor-chat-header {
                    background: linear-gradient(135deg, #2e1065 0%, #4c1d95 100%);
                    color: white;
                    padding: 16px;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                }

                .vendor-chat-header-content {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                }

                .vendor-chat-avatar {
                    width: 44px;
                    height: 44px;
                    background: rgba(255, 255, 255, 0.2);
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 20px;
                }

                .vendor-chat-title {
                    margin: 0;
                    font-size: 16px;
                    font-weight: 700;
                }

                .vendor-chat-status {
                    margin: 0;
                    font-size: 12px;
                    opacity: 0.9;
                    display: flex;
                    align-items: center;
                    gap: 5px;
                }

                .status-dot-vendor {
                    width: 8px;
                    height: 8px;
                    background: #22c55e;
                    border-radius: 50%;
                    animation: pulse 2s infinite;
                }

                .vendor-chat-close-btn {
                    background: none;
                    border: none;
                    color: white;
                    font-size: 20px;
                    cursor: pointer;
                    width: 32px;
                    height: 32px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    border-radius: 50%;
                    transition: background 0.2s;
                }

                .vendor-chat-close-btn:hover {
                    background: rgba(255, 255, 255, 0.2);
                }

                .chat-contact-form {
                    padding: 24px;
                    flex: 1;
                    overflow-y: auto;
                }

                .chat-welcome {
                    text-align: center;
                    margin-bottom: 24px;
                }

                #vendor-chat-messages-container {
                    flex: 1;
                    display: flex;
                    flex-direction: column;
                }

                .vendor-chat-messages {
                    flex: 1;
                    overflow-y: auto;
                    padding: 20px;
                    display: flex;
                    flex-direction: column;
                    gap: 12px;
                    background: linear-gradient(180deg, #f9fafb 0%, #ffffff 100%);
                }

                .vendor-chat-messages::-webkit-scrollbar {
                    width: 6px;
                }

                .vendor-chat-messages::-webkit-scrollbar-track {
                    background: transparent;
                }

                .vendor-chat-messages::-webkit-scrollbar-thumb {
                    background: #cbd5e1;
                    border-radius: 10px;
                }

                .vendor-chat-message {
                    display: flex;
                    gap: 10px;
                    animation: fadeInMessage 0.3s ease-out;
                }

                @keyframes fadeInMessage {
                    from {
                        opacity: 0;
                        transform: translateY(10px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }

                .vendor-message-avatar {
                    width: 32px;
                    height: 32px;
                    background: linear-gradient(135deg, #2e1065 0%, #4c1d95 100%);
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: white;
                    font-size: 14px;
                    flex-shrink: 0;
                }

                .vendor-customer-message {
                    flex-direction: row-reverse;
                }

                .vendor-customer-message .vendor-message-avatar {
                    background: linear-gradient(135deg, #d97706 0%, #b45309 100%);
                }

                .vendor-message-content {
                    max-width: 75%;
                    padding: 12px 16px;
                    border-radius: 16px;
                    word-wrap: break-word;
                    white-space: pre-wrap;
                }

                .vendor-message .vendor-message-content {
                    background: white;
                    color: #1f2937;
                    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
                }

                .vendor-customer-message .vendor-message-content {
                    background: linear-gradient(135deg, #2e1065 0%, #4c1d95 100%);
                    color: white;
                }

                .message-time {
                    font-size: 10px;
                    opacity: 0.6;
                    margin-top: 4px;
                }

                .vendor-chat-input {
                    padding: 16px;
                    background: white;
                    display: flex;
                    gap: 10px;
                    border-top: 1px solid #f1f5f9;
                }

                #vendor-chat-input-field {
                    flex: 1;
                    padding: 12px 16px;
                    border: 2px solid #e2e8f0;
                    border-radius: 24px;
                    outline: none;
                    font-size: 14px;
                    transition: border-color 0.2s;
                }

                #vendor-chat-input-field:focus {
                    border-color: #2e1065;
                }

                .vendor-chat-send-btn {
                    width: 44px;
                    height: 44px;
                    background: linear-gradient(135deg, #2e1065 0%, #4c1d95 100%);
                    border: none;
                    border-radius: 50%;
                    color: white;
                    cursor: pointer;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    transition: all 0.2s;
                }

                .vendor-chat-send-btn:hover {
                    transform: scale(1.1);
                    box-shadow: 0 4px 12px rgba(46, 16, 101, 0.4);
                }

                .chat-handoff {
                    padding: 12px 16px;
                    background: #f9fafb;
                    border-top: 1px solid #e5e7eb;
                }

                .whatsapp-handoff-btn {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    width: 100%;
                    padding: 10px;
                    background: linear-gradient(135deg, #25d366 0%, #128c7e 100%);
                    color: white;
                    text-decoration: none;
                    border-radius: 12px;
                    font-size: 13px;
                    font-weight: 600;
                    transition: all 0.2s;
                }

                .whatsapp-handoff-btn:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 4px 12px rgba(37, 211, 102, 0.4);
                }

                @media (max-width: 480px) {
                    .vendor-chat-window {
                        width: calc(100vw - 40px);
                        height: calc(100vh - 160px);
                    }
                }
            </style>
        `;

        // Insert chat widget if it doesn't exist
        if (!document.getElementById('vendor-chat-container')) {
            document.body.insertAdjacentHTML('beforeend', chatHTML);
        }
    }

    attachEventListeners() {
        const toggleBtn = document.getElementById('vendor-chat-toggle');
        const closeBtn = document.getElementById('vendor-chat-close');
        const startForm = document.getElementById('chat-start-form');
        const sendBtn = document.getElementById('vendor-chat-send');
        const inputField = document.getElementById('vendor-chat-input-field');

        if (toggleBtn) toggleBtn.addEventListener('click', () => this.toggleChat());
        if (closeBtn) closeBtn.addEventListener('click', () => this.toggleChat());
        if (startForm) startForm.addEventListener('submit', (e) => this.startChat(e));
        if (sendBtn) sendBtn.addEventListener('click', () => this.sendMessage());
        if (inputField) {
            inputField.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') this.sendMessage();
            });
        }
    }

    toggleChat() {
        const chatWindow = document.getElementById('vendor-chat-window');
        this.isOpen = !this.isOpen;

        if (this.isOpen) {
            chatWindow.classList.remove('hidden');
            const vendorNameEl = document.getElementById('vendor-chat-name');
            if (vendorNameEl && this.vendorInfo) {
                vendorNameEl.textContent = `Chat with ${this.vendorInfo.name}`;
            }
        } else {
            chatWindow.classList.add('hidden');
            if (this.pollingInterval) {
                clearInterval(this.pollingInterval);
            }
        }
    }

    async startChat(e) {
        e.preventDefault();

        const customerName = document.getElementById('chat-customer-name').value;
        const customerPhone = document.getElementById('chat-customer-phone').value;
        const initialMessage = document.getElementById('chat-initial-message').value;

        try {
            const response = await fetch('/api/chats', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    vendorId: this.vendorInfo.id,
                    vendorName: this.vendorInfo.name,
                    customerName,
                    customerPhone,
                    initialMessage: initialMessage || undefined
                })
            });

            const data = await response.json();

            if (data.success) {
                this.currentChat = data.chat;
                this.showChatMessages();
                this.loadMessages();
                this.startPolling();

                // Set up WhatsApp handoff
                const whatsappBtn = document.getElementById('whatsapp-handoff');
                if (whatsappBtn) {
                    whatsappBtn.href = `https://wa.me/${customerPhone.replace(/[^0-9]/g, '')}?text=Hi! I'm interested in your event decoration services.`;
                }
            }
        } catch (error) {
            alert('Failed to start chat. Please try again.');
        }
    }

    showChatMessages() {
        document.getElementById('chat-contact-form').classList.add('hidden');
        document.getElementById('vendor-chat-messages-container').classList.remove('hidden');
    }

    loadMessages() {
        if (!this.currentChat) return;

        const messagesContainer = document.getElementById('vendor-chat-messages');
        messagesContainer.innerHTML = '';

        this.currentChat.messages.forEach(msg => {
            this.displayMessage(msg);
        });

        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    displayMessage(message) {
        const messagesContainer = document.getElementById('vendor-chat-messages');
        const isCustomer = message.sender === 'customer';
        const time = new Date(message.timestamp).toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit'
        });

        const messageHTML = `
            <div class="vendor-chat-message ${isCustomer ? 'vendor-customer-message' : 'vendor-message'}">
                <div class="vendor-message-avatar">
                    <i class="fa-solid fa-${isCustomer ? 'user' : 'store'}"></i>
                </div>
                <div class="vendor-message-content">
                    <div>${this.escapeHtml(message.text)}</div>
                    <div class="message-time">${time}</div>
                </div>
            </div>
        `;

        messagesContainer.insertAdjacentHTML('beforeend', messageHTML);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    async sendMessage() {
        if (!this.currentChat) return;

        const inputField = document.getElementById('vendor-chat-input-field');
        const messageText = inputField.value.trim();

        if (!messageText) return;

        try {
            const response = await fetch(`/api/chats/${this.currentChat.id}/message`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    sender: 'customer',
                    text: messageText
                })
            });

            const data = await response.json();

            if (data.success) {
                this.currentChat.messages.push(data.message);
                this.displayMessage(data.message);
                inputField.value = '';
            }
        } catch (error) {
            console.error('Failed to send message:', error);
        }
    }

    startPolling() {
        // Poll for new messages every 3 seconds
        this.pollingInterval = setInterval(async () => {
            if (!this.currentChat) return;

            try {
                const response = await fetch(`/api/chats/${this.currentChat.id}`);
                const data = await response.json();

                if (data.success && data.chat.messages.length > this.currentChat.messages.length) {
                    // New messages received
                    const newMessages = data.chat.messages.slice(this.currentChat.messages.length);
                    newMessages.forEach(msg => {
                        this.currentChat.messages.push(msg);
                        if (msg.sender !== 'customer') {
                            this.displayMessage(msg);
                        }
                    });
                }
            } catch (error) {
                console.error('Failed to poll messages:', error);
            }
        }, 3000);
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    destroy() {
        if (this.pollingInterval) {
            clearInterval(this.pollingInterval);
        }
        const container = document.getElementById('vendor-chat-container');
        if (container) {
            container.remove();
        }
    }
}

// Make it globally available
window.VendorChatWidget = VendorChatWidget;
