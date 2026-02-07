/**
 * Event Magic Satna - AI Chatbot
 * Intelligent chatbot trained on website content
 */

class EventMagicChatbot {
    constructor() {
        this.isOpen = false;
        this.conversationHistory = [];
        this.knowledgeBase = this.initKnowledgeBase();
        this.quickReplies = [
            "What services do you offer?",
            "Show me vendors",
            "How do I book?",
            "What's your pricing?",
            "Contact information"
        ];
        this.init();
    }

    initKnowledgeBase() {
        return {
            // Services related
            services: {
                patterns: [
                    /what.*services/i,
                    /what.*do.*you.*offer/i,
                    /types.*of.*events/i,
                    /event.*types/i,
                    /what.*can.*you.*do/i
                ],
                responses: [
                    "We offer comprehensive event decoration services including:\n\n🎊 **Wedding Decor** - From royal mandaps to modern floral aisles\n💝 **Birthday Parties** - Themed decor for all ages\n💐 **Anniversaries** - Romantic candlelight setups\n🏢 **Corporate Events** - Professional launches & conferences\n👶 **Baby Showers** - Playful and elegant themes\n💍 **Engagements** - Intimate and royal setups\n\nWould you like to know more about any specific service?"
                ]
            },

            // Vendors
            vendors: {
                patterns: [
                    /vendors/i,
                    /decorators/i,
                    /who.*are.*vendors/i,
                    /show.*vendors/i,
                    /vendor.*list/i,
                    /available.*vendors/i
                ],
                responses: [
                    "We partner with Satna's finest vendors:\n\n✨ **Manku Events** - Luxury Specialists\n🌸 **Akhilesh Flowers Decoration** - Wedding Craft\n🎨 **Shree Ram Events** - Floral Art\n🎉 **Sparkle Events** - Party Planning\n👑 **Sunil Decorators** - Royal Themes\n\nAll vendors are verified and offer transparent pricing. Visit our Vendors page to view their portfolios!"
                ]
            },

            // Booking process
            booking: {
                patterns: [
                    /how.*book/i,
                    /booking.*process/i,
                    /how.*to.*hire/i,
                    /reservation/i,
                    /book.*vendor/i,
                    /how.*does.*it.*work/i
                ],
                responses: [
                    "Booking is simple and hassle-free! 📝\n\n**3 Easy Steps:**\n1. **Browse** - Explore vendors and view portfolios\n2. **Book** - Select your favorite and book directly\n3. **Celebrate** - Relax while we handle the magic!\n\n✅ No hidden fees\n✅ Direct vendor connection\n✅ Transparent pricing\n✅ 24/7 support\n\nReady to get started?"
                ]
            },

            // Pricing
            pricing: {
                patterns: [
                    /price/i,
                    /cost/i,
                    /fees/i,
                    /charges/i,
                    /how.*much/i,
                    /expensive/i,
                    /budget/i
                ],
                responses: [
                    "We believe in **100% transparent pricing**! 💰\n\n✨ **No booking fees** - Using our platform is completely FREE\n✨ **No hidden charges** - What you see is what you pay\n✨ **Direct payment** - Pay vendors directly as per agreed terms\n✨ **Best price guarantee** - Curated vendors with competitive rates\n\nPrices vary by service and customization. Contact us for specific quotes: +91 94799 83215"
                ]
            },

            // Innovation services
            innovation: {
                patterns: [
                    /innovation/i,
                    /custom/i,
                    /exclusive/i,
                    /luxury.*wedding/i,
                    /bespoke/i,
                    /in-house/i,
                    /premium/i
                ],
                responses: [
                    "Our **Innovation Wing** offers exclusive in-house services! 🌟\n\nWe handle everything directly without third-party vendors:\n\n💎 Luxury Weddings\n🎪 Themed Birthdays\n👑 Royal Engagements\n🏆 Corporate Galas\n💕 Intimate Anniversaries\n👶 Baby Showers\n\nEvery detail is crafted by our core creative team for a truly unique experience. Want to learn more?"
                ]
            },

            // Contact information
            contact: {
                patterns: [
                    /contact/i,
                    /phone/i,
                    /call/i,
                    /email/i,
                    /reach.*you/i,
                    /get.*in.*touch/i,
                    /whatsapp/i,
                    /talk.*to.*someone/i
                ],
                responses: [
                    "We'd love to hear from you! 📞\n\n**Contact Details:**\n📱 Phone: +91 94799 83215\n✉️ Email: decormyevent11@gmail.com\n📍 Location: Satna, Madhya Pradesh, India\n\n⏰ Available: Mon-Sun, 9 AM - 9 PM\n\n💬 **WhatsApp** us for instant replies!\n\nHow can we assist you with your event planning?"
                ]
            },

            // Location
            location: {
                patterns: [
                    /where.*located/i,
                    /location/i,
                    /address/i,
                    /satna/i,
                    /where.*are.*you/i,
                    /city/i
                ],
                responses: [
                    "We're proudly based in **Satna, Madhya Pradesh**! 📍\n\nDecor My Event is Satna's first one-click decoration marketplace, serving the entire city and surrounding areas.\n\n🌟 Exclusively launched in Satna\n🌟 Local vendors, world-class service\n🌟 Available for meetings by appointment\n\nServing Satna with passion and creativity!"
                ]
            },

            // About/Founder
            about: {
                patterns: [
                    /about/i,
                    /who.*are.*you/i,
                    /founder/i,
                    /anusha/i,
                    /your.*story/i,
                    /company/i,
                    /team/i
                ],
                responses: [
                    "**Decor My Event** is Satna's premier event booking platform! 🎉\n\n**Founded by:** Anusha Gautam - Innovator & Visionary\n\n**Our Mission:** Make luxury accessible and ensure every event tells a unique story.\n\n**What We Do:**\n✨ Connect you with verified, top-tier vendors\n✨ Offer exclusive in-house innovation services\n✨ Provide transparent pricing with no hidden fees\n✨ Support you from booking to execution\n\nYour celebration, our expertise!"
                ]
            },

            // Wedding specific
            wedding: {
                patterns: [
                    /wedding/i,
                    /marriage/i,
                    /mandap/i,
                    /bride/i,
                    /groom/i,
                    /shaadi/i
                ],
                responses: [
                    "Planning a wedding? We make it magical! 💒\n\n**Wedding Services:**\n🌹 Royal mandap designs\n🌸 Floral aisle decorations\n✨ Lighting & ambiance\n🎨 Custom color themes\n📸 Instagram-worthy setups\n\n**Options:**\n1. Browse our verified vendor network\n2. Choose our exclusive Innovation services for in-house luxury\n\nEvery wedding is unique - let's create yours! What's your vision?"
                ]
            },

            // Birthday specific
            birthday: {
                patterns: [
                    /birthday/i,
                    /bday/i,
                    /party.*kids/i,
                    /balloon/i,
                    /theme.*party/i
                ],
                responses: [
                    "Let's make that birthday unforgettable! 🎂🎈\n\n**Birthday Packages:**\n🎪 Themed decor for all ages\n🎨 Custom balloon art\n🦸 Superhero setups\n🧚 Fairy tale themes\n🎮 Trendy modern designs\n\n**We offer:**\n✅ Vendor network options\n✅ In-house Innovation themes (no third parties!)\n\nFrom intimate celebrations to grand bashes - we've got you covered!"
                ]
            },

            // Greetings
            greetings: {
                patterns: [
                    /^hi$/i,
                    /^hello$/i,
                    /^hey$/i,
                    /^namaste$/i,
                    /good.*morning/i,
                    /good.*evening/i,
                    /good.*afternoon/i
                ],
                responses: [
                    "Hello! Welcome to Decor My Event! 👋✨\n\nI'm here to help you plan the perfect celebration. Whether it's a wedding, birthday, anniversary, or any special occasion, I can guide you through:\n\n💝 Our services\n🎨 Available vendors\n📋 Booking process\n💰 Pricing details\n\nWhat would you like to know?"
                ]
            },

            // Thanks
            thanks: {
                patterns: [
                    /thank/i,
                    /thanks/i,
                    /appreciate/i
                ],
                responses: [
                    "You're very welcome! 😊 Happy to help!\n\nIs there anything else you'd like to know about our services?"
                ]
            },

            // Default fallback
            fallback: {
                patterns: [],
                responses: [
                    "I'd be happy to help you with that! For specific inquiries, our team is just a call away:\n\n📱 **Call us:** +91 94799 83215\n💬 **WhatsApp:** Quick responses!\n✉️ **Email:** decormyevent11@gmail.com\n\nOr try asking about:\n• Our services\n• Vendors\n• Booking process\n• Pricing\n\nWhat else can I help you with?"
                ]
            }
        };
    }

    init() {
        this.createChatWidget();
        this.attachEventListeners();
    }

    createChatWidget() {
        const chatHTML = `
            <!-- Chatbot Widget -->
            <div id="chatbot-container" class="chatbot-container">
                <!-- Chat Button -->
                <button id="chatbot-toggle" class="chatbot-toggle" aria-label="Open chat">
                    <i class="fa-solid fa-comments"></i>
                    <span class="chat-badge">AI</span>
                </button>

                <!-- Chat Window -->
                <div id="chatbot-window" class="chatbot-window hidden">
                    <!-- Header -->
                    <div class="chatbot-header">
                        <div class="chatbot-header-content">
                            <div class="chatbot-avatar">
                                <i class="fa-solid fa-robot"></i>
                            </div>
                            <div>
                                <h3 class="chatbot-title">Event Assistant</h3>
                                <p class="chatbot-status">
                                    <span class="status-dot"></span> Online
                                </p>
                            </div>
                        </div>
                        <button id="chatbot-close" class="chatbot-close-btn">
                            <i class="fa-solid fa-xmark"></i>
                        </button>
                    </div>

                    <!-- Messages Area -->
                    <div id="chatbot-messages" class="chatbot-messages">
                        <div class="chat-message bot-message">
                            <div class="message-avatar">
                                <i class="fa-solid fa-robot"></i>
                            </div>
                            <div class="message-content">
                                <p>Hi! I'm your Event Magic assistant! 👋✨</p>
                                <p>I can help you with information about our services, vendors, booking process, and more. How can I assist you today?</p>
                            </div>
                        </div>
                    </div>

                    <!-- Quick Replies -->
                    <div id="chatbot-quick-replies" class="chatbot-quick-replies">
                        ${this.quickReplies.map(reply =>
            `<button class="quick-reply-btn" data-message="${reply}">${reply}</button>`
        ).join('')}
                    </div>

                    <!-- Input Area -->
                    <div class="chatbot-input">
                        <input 
                            type="text" 
                            id="chatbot-input-field" 
                            placeholder="Type your message..." 
                            autocomplete="off"
                        />
                        <button id="chatbot-send" class="chatbot-send-btn">
                            <i class="fa-solid fa-paper-plane"></i>
                        </button>
                    </div>

                    <!-- Powered By -->
                    <div class="chatbot-footer">
                        <span>Powered by Event Magic AI</span>
                    </div>
                </div>
            </div>

            <!-- Chatbot Styles -->
            <style>
                .chatbot-container {
                    position: fixed;
                    bottom: 20px;
                    right: 20px;
                    z-index: 9999;
                    font-family: 'Plus Jakarta Sans', sans-serif;
                }

                .chatbot-toggle {
                    width: 60px;
                    height: 60px;
                    border-radius: 50%;
                    background: linear-gradient(135deg, #d97706 0%, #b45309 100%);
                    border: none;
                    color: white;
                    font-size: 24px;
                    cursor: pointer;
                    box-shadow: 0 4px 20px rgba(217, 119, 6, 0.4);
                    transition: all 0.3s ease;
                    position: relative;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }

                .chatbot-toggle:hover {
                    transform: scale(1.1);
                    box-shadow: 0 6px 30px rgba(217, 119, 6, 0.6);
                }

                .chat-badge {
                    position: absolute;
                    top: -5px;
                    right: -5px;
                    background: #2e1065;
                    color: white;
                    font-size: 10px;
                    font-weight: bold;
                    padding: 2px 6px;
                    border-radius: 10px;
                    border: 2px solid white;
                }

                .chatbot-window {
                    position: absolute;
                    bottom: 80px;
                    right: 0;
                    width: 380px;
                    max-width: calc(100vw - 40px);
                    height: 550px;
                    max-height: calc(100vh - 140px);
                    background: rgba(255, 255, 255, 0.98);
                    backdrop-filter: blur(20px);
                    border-radius: 20px;
                    box-shadow: 0 10px 40px rgba(0, 0, 0, 0.15);
                    border: 1px solid rgba(255, 255, 255, 0.8);
                    display: flex;
                    flex-direction: column;
                    overflow: hidden;
                    animation: slideUp 0.3s ease-out;
                }

                @keyframes slideUp {
                    from {
                        opacity: 0;
                        transform: translateY(20px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }

                .chatbot-window.hidden {
                    display: none;
                }

                .chatbot-header {
                    background: linear-gradient(135deg, #2e1065 0%, #4c1d95 100%);
                    color: white;
                    padding: 16px;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                }

                .chatbot-header-content {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                }

                .chatbot-avatar {
                    width: 40px;
                    height: 40px;
                    background: rgba(255, 255, 255, 0.2);
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 20px;
                }

                .chatbot-title {
                    margin: 0;
                    font-size: 16px;
                    font-weight: 700;
                }

                .chatbot-status {
                    margin: 0;
                    font-size: 12px;
                    opacity: 0.9;
                    display: flex;
                    align-items: center;
                    gap: 5px;
                }

                .status-dot {
                    width: 8px;
                    height: 8px;
                    background: #22c55e;
                    border-radius: 50%;
                    animation: pulse 2s infinite;
                }

                @keyframes pulse {
                    0%, 100% { opacity: 1; }
                    50% { opacity: 0.5; }
                }

                .chatbot-close-btn {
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

                .chatbot-close-btn:hover {
                    background: rgba(255, 255, 255, 0.2);
                }

                .chatbot-messages {
                    flex: 1;
                    overflow-y: auto;
                    padding: 20px;
                    display: flex;
                    flex-direction: column;
                    gap: 16px;
                    background: linear-gradient(180deg, #fff1f2 0%, #ffffff 40%);
                }

                .chatbot-messages::-webkit-scrollbar {
                    width: 6px;
                }

                .chatbot-messages::-webkit-scrollbar-track {
                    background: transparent;
                }

                .chatbot-messages::-webkit-scrollbar-thumb {
                    background: #cbd5e1;
                    border-radius: 10px;
                }

                .chat-message {
                    display: flex;
                    gap: 10px;
                    animation: fadeIn 0.3s ease-out;
                }

                @keyframes fadeIn {
                    from {
                        opacity: 0;
                        transform: translateY(10px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }

                .message-avatar {
                    width: 32px;
                    height: 32px;
                    background: linear-gradient(135deg, #d97706 0%, #b45309 100%);
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: white;
                    font-size: 16px;
                    flex-shrink: 0;
                }

                .user-message {
                    flex-direction: row-reverse;
                }

                .user-message .message-avatar {
                    background: linear-gradient(135deg, #2e1065 0%, #4c1d95 100%);
                }

                .message-content {
                    max-width: 75%;
                    background: white;
                    padding: 12px 16px;
                    border-radius: 16px;
                    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
                    white-space: pre-wrap;
                    word-wrap: break-word;
                }

                .user-message .message-content {
                    background: linear-gradient(135deg, #2e1065 0%, #4c1d95 100%);
                    color: white;
                }

                .message-content p {
                    margin: 0 0 8px 0;
                    line-height: 1.5;
                    font-size: 14px;
                }

                .message-content p:last-child {
                    margin-bottom: 0;
                }

                .typing-indicator {
                    display: flex;
                    gap: 4px;
                    padding: 8px 0;
                }

                .typing-dot {
                    width: 8px;
                    height: 8px;
                    background: #94a3b8;
                    border-radius: 50%;
                    animation: typing 1.4s infinite;
                }

                .typing-dot:nth-child(2) {
                    animation-delay: 0.2s;
                }

                .typing-dot:nth-child(3) {
                    animation-delay: 0.4s;
                }

                @keyframes typing {
                    0%, 60%, 100% {
                        transform: translateY(0);
                    }
                    30% {
                        transform: translateY(-10px);
                    }
                }

                .chatbot-quick-replies {
                    padding: 0 16px 12px;
                    display: flex;
                    flex-wrap: wrap;
                    gap: 8px;
                    background: white;
                }

                .quick-reply-btn {
                    background: linear-gradient(135deg, #fff1f2 0%, #fce7f3 100%);
                    border: 1px solid #fecdd3;
                    color: #d97706;
                    padding: 8px 14px;
                    border-radius: 20px;
                    font-size: 12px;
                    font-weight: 600;
                    cursor: pointer;
                    transition: all 0.2s;
                    white-space: nowrap;
                }

                .quick-reply-btn:hover {
                    background: linear-gradient(135deg, #d97706 0%, #b45309 100%);
                    color: white;
                    border-color: #d97706;
                    transform: translateY(-2px);
                }

                .chatbot-input {
                    padding: 16px;
                    background: white;
                    display: flex;
                    gap: 10px;
                    border-top: 1px solid #f1f5f9;
                }

                #chatbot-input-field {
                    flex: 1;
                    padding: 12px 16px;
                    border: 2px solid #e2e8f0;
                    border-radius: 24px;
                    outline: none;
                    font-size: 14px;
                    transition: border-color 0.2s;
                }

                #chatbot-input-field:focus {
                    border-color: #d97706;
                }

                .chatbot-send-btn {
                    width: 44px;
                    height: 44px;
                    background: linear-gradient(135deg, #d97706 0%, #b45309 100%);
                    border: none;
                    border-radius: 50%;
                    color: white;
                    cursor: pointer;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    transition: all 0.2s;
                }

                .chatbot-send-btn:hover {
                    transform: scale(1.1);
                    box-shadow: 0 4px 12px rgba(217, 119, 6, 0.4);
                }

                .chatbot-footer {
                    padding: 8px;
                    text-align: center;
                    font-size: 11px;
                    color: #94a3b8;
                    background: white;
                    border-top: 1px solid#f1f5f9;
                }

                @media (max-width: 480px) {
                    .chatbot-window {
                        width: calc(100vw - 40px);
                        height: calc(100vh - 140px);
                        bottom: 80px;
                    }

                    .message-content {
                        max-width: 80%;
                    }
                }
            </style>
        `;

        document.body.insertAdjacentHTML('beforeend', chatHTML);
    }

    attachEventListeners() {
        const toggleBtn = document.getElementById('chatbot-toggle');
        const closeBtn = document.getElementById('chatbot-close');
        const sendBtn = document.getElementById('chatbot-send');
        const inputField = document.getElementById('chatbot-input-field');
        const quickReplyButtons = document.querySelectorAll('.quick-reply-btn');

        toggleBtn.addEventListener('click', () => this.toggleChat());
        closeBtn.addEventListener('click', () => this.toggleChat());
        sendBtn.addEventListener('click', () => this.sendMessage());
        inputField.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.sendMessage();
        });

        quickReplyButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const message = e.target.dataset.message;
                this.sendMessage(message);
            });
        });
    }

    toggleChat() {
        const chatWindow = document.getElementById('chatbot-window');
        this.isOpen = !this.isOpen;

        if (this.isOpen) {
            chatWindow.classList.remove('hidden');
            // Track chatbot open
            if (typeof trackActivity === 'function') {
                trackActivity('chatbot_opened', 'User opened chatbot');
            }
        } else {
            chatWindow.classList.add('hidden');
        }
    }

    sendMessage(predefinedMessage = null) {
        const inputField = document.getElementById('chatbot-input-field');
        const message = predefinedMessage || inputField.value.trim();

        if (!message) return;

        // Add user message
        this.addMessage(message, 'user');
        inputField.value = '';

        // Show typing indicator
        this.showTyping();

        // Get response after delay (simulate thinking)
        setTimeout(() => {
            this.hideTyping();
            const response = this.getResponse(message);
            this.addMessage(response, 'bot');

            // Track interaction
            if (typeof trackActivity === 'function') {
                trackActivity('chatbot_message', 'User sent message', { message: message.substring(0, 50) });
            }
        }, 800 + Math.random() * 400);
    }

    addMessage(text, sender) {
        const messagesContainer = document.getElementById('chatbot-messages');
        const messageHTML = `
            <div class="chat-message ${sender}-message">
                <div class="message-avatar">
                    <i class="fa-solid fa-${sender === 'bot' ? 'robot' : 'user'}"></i>
                </div>
                <div class="message-content">
                    <p>${this.formatMessage(text)}</p>
                </div>
            </div>
        `;

        messagesContainer.insertAdjacentHTML('beforeend', messageHTML);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;

        this.conversationHistory.push({ sender, text, timestamp: new Date() });
    }

    formatMessage(text) {
        // Convert markdown-style formatting to HTML
        return text
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') // Bold
            .replace(/\n/g, '<br>'); // Line breaks
    }

    showTyping() {
        const messagesContainer = document.getElementById('chatbot-messages');
        const typingHTML = `
            <div class="chat-message bot-message typing-message">
                <div class="message-avatar">
                    <i class="fa-solid fa-robot"></i>
                </div>
                <div class="message-content">
                    <div class="typing-indicator">
                        <div class="typing-dot"></div>
                        <div class="typing-dot"></div>
                        <div class="typing-dot"></div>
                    </div>
                </div>
            </div>
        `;
        messagesContainer.insertAdjacentHTML('beforeend', typingHTML);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    hideTyping() {
        const typingMessage = document.querySelector('.typing-message');
        if (typingMessage) {
            typingMessage.remove();
        }
    }

    getResponse(userMessage) {
        const normalizedMessage = userMessage.toLowerCase().trim();

        // Check each category in knowledge base
        for (const [category, data] of Object.entries(this.knowledgeBase)) {
            for (const pattern of data.patterns) {
                if (pattern.test(normalizedMessage)) {
                    return data.responses[Math.floor(Math.random() * data.responses.length)];
                }
            }
        }

        // Fallback response
        return this.knowledgeBase.fallback.responses[0];
    }
}

// Initialize chatbot when DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        new EventMagicChatbot();
    });
} else {
    new EventMagicChatbot();
}
