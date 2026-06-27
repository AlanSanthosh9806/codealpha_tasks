/**
 * FAQ Database
 * Contains questions and answers for the chatbot
 * Organized by category for easier management
 */

const FAQ_DATA = [
    // Pricing & Plans
    {
        id: 1,
        category: "pricing",
        question: "What are your pricing plans?",
        keywords: ["price", "pricing", "cost", "plan", "plans", "subscription", "pay", "payment", "fee", "fees", "charge"],
        answer: "We offer three pricing plans:\n\n• **Basic**: $9/month - Perfect for individuals\n• **Pro**: $29/month - Great for small teams\n• **Enterprise**: $99/month - For large organizations\n\nAll plans include a 14-day free trial!"
    },
    {
        id: 2,
        category: "pricing",
        question: "Is there a free trial available?",
        keywords: ["free", "trial", "try", "demo", "test", "sample"],
        answer: "Yes! We offer a 14-day free trial on all plans. No credit card required to start. You'll have full access to all features during the trial period."
    },
    {
        id: 3,
        category: "pricing",
        question: "Do you offer discounts for annual billing?",
        keywords: ["discount", "annual", "yearly", "save", "saving", "cheaper", "deal"],
        answer: "Absolutely! When you choose annual billing, you save 20% compared to monthly payments. That's like getting over 2 months free!"
    },

    // Features
    {
        id: 4,
        category: "features",
        question: "What features are included in the product?",
        keywords: ["feature", "features", "include", "included", "capability", "function", "what can", "do"],
        answer: "Our product includes:\n\n• Real-time collaboration\n• Cloud storage (up to 100GB)\n• Advanced analytics dashboard\n• API access\n• Mobile apps (iOS & Android)\n• 24/7 customer support\n• Custom integrations"
    },
    {
        id: 5,
        category: "features",
        question: "Can I integrate with other tools?",
        keywords: ["integrate", "integration", "connect", "sync", "api", "zapier", "slack", "tools", "apps"],
        answer: "Yes! We integrate with 100+ popular tools including:\n\n• Slack\n• Microsoft Teams\n• Google Workspace\n• Salesforce\n• Zapier\n• And many more!\n\nWe also provide a REST API for custom integrations."
    },
    {
        id: 6,
        category: "features",
        question: "Is there a mobile app?",
        keywords: ["mobile", "app", "ios", "android", "phone", "tablet", "smartphone"],
        answer: "Yes! Our mobile app is available for both iOS and Android devices. You can download it from the App Store or Google Play Store. The app syncs seamlessly with your desktop account."
    },

    // Account & Billing
    {
        id: 7,
        category: "account",
        question: "How do I cancel my subscription?",
        keywords: ["cancel", "cancellation", "stop", "end", "terminate", "unsubscribe", "quit"],
        answer: "To cancel your subscription:\n\n1. Go to Settings → Billing\n2. Click 'Cancel Subscription'\n3. Follow the prompts\n\nYour access continues until the end of your billing period. No refunds for partial months, but you can always reactivate later!"
    },
    {
        id: 8,
        category: "account",
        question: "How can I reset my password?",
        keywords: ["password", "reset", "forgot", "forgotten", "change", "login", "signin", "access"],
        answer: "To reset your password:\n\n1. Click 'Forgot Password' on the login page\n2. Enter your email address\n3. Check your inbox for the reset link\n4. Create a new password\n\nThe reset link expires in 24 hours. If you don't receive the email, check your spam folder."
    },
    {
        id: 9,
        category: "account",
        question: "How do I update my billing information?",
        keywords: ["billing", "payment", "credit card", "update", "change", "card", "invoice"],
        answer: "To update your billing information:\n\n1. Log in to your account\n2. Go to Settings → Billing\n3. Click 'Update Payment Method'\n4. Enter your new payment details\n\nChanges take effect on your next billing cycle."
    },

    // Refunds
    {
        id: 10,
        category: "refunds",
        question: "What is your refund policy?",
        keywords: ["refund", "money back", "return", "policy", "guarantee", "reimburse"],
        answer: "We offer a 30-day money-back guarantee for all new subscriptions. If you're not satisfied, contact our support team within 30 days of your purchase for a full refund. No questions asked!"
    },
    {
        id: 11,
        category: "refunds",
        question: "How long do refunds take to process?",
        keywords: ["refund", "process", "time", "long", "days", "when", "receive"],
        answer: "Refunds typically process within 5-10 business days, depending on your bank or payment provider. You'll receive an email confirmation once the refund is initiated."
    },

    // Technical Support
    {
        id: 12,
        category: "support",
        question: "How do I contact customer support?",
        keywords: ["contact", "support", "help", "customer service", "reach", "talk", "speak", "email", "phone"],
        answer: "You can reach our support team through:\n\n• **Email**: support@example.com\n• **Live Chat**: Available 24/7 on our website\n• **Phone**: 1-800-123-4567 (Mon-Fri, 9am-6pm EST)\n\nWe typically respond within 2 hours during business hours."
    },
    {
        id: 13,
        category: "support",
        question: "The product isn't working properly. What should I do?",
        keywords: ["not working", "broken", "bug", "error", "issue", "problem", "crash", "fix", "help", "trouble"],
        answer: "Sorry to hear you're having trouble! Try these steps:\n\n1. Clear your browser cache and cookies\n2. Try a different browser\n3. Check our status page for outages\n4. Disable browser extensions\n\nIf the issue persists, contact support with:\n• Your browser/device info\n• Screenshots of the error\n• Steps to reproduce the problem"
    },
    {
        id: 14,
        category: "support",
        question: "Is the service available in my country?",
        keywords: ["country", "available", "region", "location", "international", "worldwide", "global", "where"],
        answer: "Our service is available in over 150 countries worldwide! However, some features may be restricted based on local regulations. Check our website for a full list of supported countries and any regional limitations."
    },

    // Security & Privacy
    {
        id: 15,
        category: "security",
        question: "Is my data secure?",
        keywords: ["secure", "security", "safe", "data", "privacy", "protect", "encryption", "hack"],
        answer: "Absolutely! We take security seriously:\n\n• 256-bit SSL encryption\n• SOC 2 Type II certified\n• GDPR compliant\n• Regular security audits\n• Two-factor authentication available\n• Data backed up in multiple locations\n\nYour data is never sold to third parties."
    },
    {
        id: 16,
        category: "security",
        question: "How do I enable two-factor authentication?",
        keywords: ["two factor", "2fa", "authentication", "security", "verify", "code", "authenticator"],
        answer: "To enable two-factor authentication:\n\n1. Go to Settings → Security\n2. Click 'Enable 2FA'\n3. Scan the QR code with an authenticator app (like Google Authenticator)\n4. Enter the verification code\n5. Save your backup codes!\n\n2FA adds an extra layer of security to your account."
    },

    // Getting Started
    {
        id: 17,
        category: "getting-started",
        question: "How do I get started?",
        keywords: ["start", "started", "begin", "new", "setup", "create", "account", "sign up", "register"],
        answer: "Getting started is easy!\n\n1. Sign up at our website\n2. Verify your email\n3. Complete the onboarding wizard\n4. Explore our interactive tutorials\n\nNeed help? Check out our Getting Started Guide or watch our video tutorials!"
    },
    {
        id: 18,
        category: "getting-started",
        question: "Do you have tutorials or documentation?",
        keywords: ["tutorial", "tutorials", "documentation", "docs", "guide", "learn", "how to", "help", "manual"],
        answer: "Yes! We have extensive learning resources:\n\n• **Documentation**: docs.example.com\n• **Video Tutorials**: YouTube channel\n• **Knowledge Base**: 500+ articles\n• **Webinars**: Weekly live sessions\n• **Community Forum**: Ask questions & share tips\n\nNew to the product? Start with our Quick Start Guide!"
    },

    // Team & Collaboration
    {
        id: 19,
        category: "teams",
        question: "How many team members can I add?",
        keywords: ["team", "members", "users", "seats", "people", "add", "invite", "collaborate"],
        answer: "Team member limits depend on your plan:\n\n• **Basic**: 1 user\n• **Pro**: Up to 10 users\n• **Enterprise**: Unlimited users\n\nNeed more seats? Contact us for custom pricing!"
    },
    {
        id: 20,
        category: "teams",
        question: "How do I invite team members?",
        keywords: ["invite", "add", "team", "member", "colleague", "share", "collaborate"],
        answer: "To invite team members:\n\n1. Go to Settings → Team\n2. Click 'Invite Members'\n3. Enter their email addresses\n4. Select their role (Admin, Editor, or Viewer)\n5. Click 'Send Invitations'\n\nThey'll receive an email with instructions to join!"
    }
];

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = FAQ_DATA;
}
