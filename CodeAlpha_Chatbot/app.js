/**
 * FAQ Chatbot Application
 * Main application logic for the chat interface
 */

class FAQChatbot {
    constructor() {
        this.chatMessages = document.getElementById('chatMessages');
        this.chatForm = document.getElementById('chatForm');
        this.userInput = document.getElementById('userInput');
        
        this.init();
    }

    init() {
        // Bind event listeners
        this.chatForm.addEventListener('submit', (e) => this.handleSubmit(e));
        
        // Focus input on load
        this.userInput.focus();

        // Add suggested questions after initial message
        this.addSuggestions();
    }

    /**
     * Handle form submission
     */
    async handleSubmit(event) {
        event.preventDefault();
        
        const query = this.userInput.value.trim();
        if (!query) return;

        // Add user message
        this.addMessage(query, 'user');
        this.userInput.value = '';

        // Show typing indicator
        this.showTypingIndicator();

        // Simulate processing delay for natural feel
        await this.delay(500 + Math.random() * 500);

        // Find matching FAQ
        const result = NLP.findBestMatch(query, FAQ_DATA);

        // Remove typing indicator
        this.hideTypingIndicator();

        // Display response
        if (result) {
            this.displayFAQResponse(result);
        } else {
            this.displayNoMatchResponse();
        }

        // Scroll to bottom
        this.scrollToBottom();
    }

    /**
     * Add a message to the chat
     */
    addMessage(content, type, additionalHTML = '') {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${type}-message`;
        
        const contentDiv = document.createElement('div');
        contentDiv.className = 'message-content';
        
        // Convert markdown-like formatting
        const formattedContent = this.formatContent(content);
        contentDiv.innerHTML = `<p>${formattedContent}</p>${additionalHTML}`;
        
        messageDiv.appendChild(contentDiv);
        this.chatMessages.appendChild(messageDiv);
        
        this.scrollToBottom();
    }

    /**
     * Format content with basic markdown
     */
    formatContent(text) {
        return text
            // Bold
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            // Line breaks
            .replace(/\n\n/g, '</p><p>')
            .replace(/\n/g, '<br>')
            // Lists
            .replace(/^• /gm, '&bull; ');
    }

    /**
     * Display FAQ response with confidence indicator
     */
    displayFAQResponse(result) {
        const { match, score, confidence, alternatives } = result;
        
        let additionalHTML = '';
        
        // Add confidence indicator
        const confidencePercent = Math.round(score * 100);
        additionalHTML += `<p class="confidence ${confidence}">Match confidence: ${confidencePercent}%</p>`;
        
        // If low confidence, suggest alternatives or clarification
        if (confidence === 'low' && alternatives.length > 0) {
            additionalHTML += '<p class="hint">Did you mean one of these?</p>';
            additionalHTML += '<div class="suggestions">';
            alternatives.forEach(alt => {
                additionalHTML += `<button class="suggestion-btn" onclick="chatbot.askQuestion('${this.escapeHTML(alt.faq.question)}')">${this.escapeHTML(alt.faq.question)}</button>`;
            });
            additionalHTML += '</div>';
        }

        this.addMessage(match.answer, 'bot', additionalHTML);
    }

    /**
     * Display response when no match is found
     */
    displayNoMatchResponse() {
        const noMatchMessages = [
            "I'm sorry, I couldn't find a specific answer to your question. Here are some things you can ask me about:",
            "I don't have an exact match for that question. Try asking about:",
            "Hmm, I'm not sure about that. Here are some topics I can help with:"
        ];
        
        const randomMessage = noMatchMessages[Math.floor(Math.random() * noMatchMessages.length)];
        
        // Get unique categories
        const categories = [...new Set(FAQ_DATA.map(faq => faq.category))];
        
        let suggestionsHTML = '<div class="suggestions">';
        
        // Show one example question from each category
        categories.slice(0, 4).forEach(category => {
            const faq = FAQ_DATA.find(f => f.category === category);
            if (faq) {
                suggestionsHTML += `<button class="suggestion-btn" onclick="chatbot.askQuestion('${this.escapeHTML(faq.question)}')">${this.escapeHTML(faq.question)}</button>`;
            }
        });
        
        suggestionsHTML += '</div>';
        
        this.addMessage(randomMessage, 'bot', suggestionsHTML);
    }

    /**
     * Add initial suggestions
     */
    addSuggestions() {
        const suggestions = [
            "What are your pricing plans?",
            "How do I contact support?",
            "Is my data secure?",
            "Do you offer refunds?"
        ];

        const suggestionsDiv = document.createElement('div');
        suggestionsDiv.className = 'message bot-message';
        suggestionsDiv.innerHTML = `
            <div class="message-content">
                <div class="suggestions">
                    ${suggestions.map(q => `<button class="suggestion-btn" onclick="chatbot.askQuestion('${this.escapeHTML(q)}')">${q}</button>`).join('')}
                </div>
            </div>
        `;
        
        this.chatMessages.appendChild(suggestionsDiv);
    }

    /**
     * Handle clicking a suggested question
     */
    askQuestion(question) {
        this.userInput.value = question;
        this.chatForm.dispatchEvent(new Event('submit'));
    }

    /**
     * Show typing indicator
     */
    showTypingIndicator() {
        const indicator = document.createElement('div');
        indicator.className = 'message bot-message';
        indicator.id = 'typingIndicator';
        indicator.innerHTML = `
            <div class="typing-indicator">
                <span></span>
                <span></span>
                <span></span>
            </div>
        `;
        this.chatMessages.appendChild(indicator);
        this.scrollToBottom();
    }

    /**
     * Hide typing indicator
     */
    hideTypingIndicator() {
        const indicator = document.getElementById('typingIndicator');
        if (indicator) {
            indicator.remove();
        }
    }

    /**
     * Scroll chat to bottom
     */
    scrollToBottom() {
        this.chatMessages.scrollTop = this.chatMessages.scrollHeight;
    }

    /**
     * Escape HTML to prevent XSS
     */
    escapeHTML(str) {
        const div = document.createElement('div');
        div.textContent = str;
        return div.innerHTML.replace(/'/g, "\\'");
    }

    /**
     * Promise-based delay
     */
    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}

// Initialize chatbot when DOM is ready
let chatbot;
document.addEventListener('DOMContentLoaded', () => {
    chatbot = new FAQChatbot();
});
