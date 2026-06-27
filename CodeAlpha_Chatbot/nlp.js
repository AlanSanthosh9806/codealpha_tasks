/**
 * NLP Processing Module
 * Handles text preprocessing and similarity matching for FAQ chatbot
 */

const NLP = {
    // Common English stop words to filter out
    stopWords: new Set([
        'i', 'me', 'my', 'myself', 'we', 'our', 'ours', 'ourselves', 'you', "you're",
        "you've", "you'll", "you'd", 'your', 'yours', 'yourself', 'yourselves',
        'he', 'him', 'his', 'himself', 'she', "she's", 'her', 'hers', 'herself',
        'it', "it's", 'its', 'itself', 'they', 'them', 'their', 'theirs', 'themselves',
        'what', 'which', 'who', 'whom', 'this', 'that', "that'll", 'these', 'those',
        'am', 'is', 'are', 'was', 'were', 'be', 'been', 'being', 'have', 'has', 'had',
        'having', 'do', 'does', 'did', 'doing', 'a', 'an', 'the', 'and', 'but', 'if',
        'or', 'because', 'as', 'until', 'while', 'of', 'at', 'by', 'for', 'with',
        'about', 'against', 'between', 'into', 'through', 'during', 'before', 'after',
        'above', 'below', 'to', 'from', 'up', 'down', 'in', 'out', 'on', 'off', 'over',
        'under', 'again', 'further', 'then', 'once', 'here', 'there', 'when', 'where',
        'why', 'how', 'all', 'each', 'few', 'more', 'most', 'other', 'some', 'such',
        'no', 'nor', 'not', 'only', 'own', 'same', 'so', 'than', 'too', 'very', 's',
        't', 'can', 'will', 'just', 'don', "don't", 'should', "should've", 'now', 'd',
        'll', 'm', 'o', 're', 've', 'y', 'ain', 'aren', "aren't", 'couldn', "couldn't",
        'didn', "didn't", 'doesn', "doesn't", 'hadn', "hadn't", 'hasn', "hasn't",
        'haven', "haven't", 'isn', "isn't", 'ma', 'mightn', "mightn't", 'mustn',
        "mustn't", 'needn', "needn't", 'shan', "shan't", 'shouldn', "shouldn't",
        'wasn', "wasn't", 'weren', "weren't", 'won', "won't", 'wouldn', "wouldn't",
        'please', 'thanks', 'thank', 'hello', 'hi', 'hey'
    ]),

    // Simple stemming rules (Porter Stemmer simplified)
    stemRules: [
        { suffix: 'ing', replacement: '' },
        { suffix: 'ed', replacement: '' },
        { suffix: 'ly', replacement: '' },
        { suffix: 'ies', replacement: 'y' },
        { suffix: 'es', replacement: '' },
        { suffix: 's', replacement: '' },
        { suffix: 'ment', replacement: '' },
        { suffix: 'tion', replacement: '' },
        { suffix: 'ness', replacement: '' },
        { suffix: 'able', replacement: '' },
        { suffix: 'ible', replacement: '' }
    ],

    /**
     * Tokenize text into words
     * @param {string} text - Input text
     * @returns {string[]} Array of tokens
     */
    tokenize(text) {
        if (!text || typeof text !== 'string') return [];
        
        return text
            .toLowerCase()
            .replace(/[^\w\s'-]/g, ' ')  // Remove punctuation except apostrophes and hyphens
            .replace(/\s+/g, ' ')         // Normalize whitespace
            .trim()
            .split(' ')
            .filter(token => token.length > 0);
    },

    /**
     * Remove stop words from tokens
     * @param {string[]} tokens - Array of tokens
     * @returns {string[]} Filtered tokens
     */
    removeStopWords(tokens) {
        return tokens.filter(token => !this.stopWords.has(token.toLowerCase()));
    },

    /**
     * Simple stemming - reduce words to their root form
     * @param {string} word - Word to stem
     * @returns {string} Stemmed word
     */
    stem(word) {
        if (word.length < 4) return word;
        
        let stemmed = word.toLowerCase();
        
        for (const rule of this.stemRules) {
            if (stemmed.endsWith(rule.suffix) && stemmed.length > rule.suffix.length + 2) {
                stemmed = stemmed.slice(0, -rule.suffix.length) + rule.replacement;
                break;
            }
        }
        
        return stemmed;
    },

    /**
     * Full preprocessing pipeline
     * @param {string} text - Input text
     * @returns {string[]} Processed tokens
     */
    preprocess(text) {
        const tokens = this.tokenize(text);
        const filtered = this.removeStopWords(tokens);
        const stemmed = filtered.map(token => this.stem(token));
        return stemmed;
    },

    /**
     * Create term frequency vector from tokens
     * @param {string[]} tokens - Array of tokens
     * @returns {Map<string, number>} Term frequency map
     */
    createTFVector(tokens) {
        const tf = new Map();
        
        for (const token of tokens) {
            tf.set(token, (tf.get(token) || 0) + 1);
        }
        
        return tf;
    },

    /**
     * Calculate cosine similarity between two term frequency vectors
     * @param {Map<string, number>} vec1 - First TF vector
     * @param {Map<string, number>} vec2 - Second TF vector
     * @returns {number} Cosine similarity (0-1)
     */
    cosineSimilarity(vec1, vec2) {
        let dotProduct = 0;
        let magnitude1 = 0;
        let magnitude2 = 0;

        // Calculate dot product and magnitude of vec1
        for (const [term, freq] of vec1) {
            magnitude1 += freq * freq;
            if (vec2.has(term)) {
                dotProduct += freq * vec2.get(term);
            }
        }

        // Calculate magnitude of vec2
        for (const freq of vec2.values()) {
            magnitude2 += freq * freq;
        }

        magnitude1 = Math.sqrt(magnitude1);
        magnitude2 = Math.sqrt(magnitude2);

        if (magnitude1 === 0 || magnitude2 === 0) return 0;

        return dotProduct / (magnitude1 * magnitude2);
    },

    /**
     * Calculate Jaccard similarity between two token sets
     * @param {string[]} tokens1 - First token array
     * @param {string[]} tokens2 - Second token array
     * @returns {number} Jaccard similarity (0-1)
     */
    jaccardSimilarity(tokens1, tokens2) {
        const set1 = new Set(tokens1);
        const set2 = new Set(tokens2);
        
        const intersection = new Set([...set1].filter(x => set2.has(x)));
        const union = new Set([...set1, ...set2]);
        
        if (union.size === 0) return 0;
        
        return intersection.size / union.size;
    },

    /**
     * Calculate keyword match score
     * @param {string[]} queryTokens - User query tokens
     * @param {string[]} keywords - FAQ keywords
     * @returns {number} Match score (0-1)
     */
    keywordMatchScore(queryTokens, keywords) {
        if (!keywords || keywords.length === 0) return 0;
        
        const querySet = new Set(queryTokens.map(t => this.stem(t)));
        const keywordStems = keywords.map(k => this.stem(k));
        
        let matches = 0;
        for (const keyword of keywordStems) {
            if (querySet.has(keyword)) {
                matches++;
            }
        }
        
        return matches / keywords.length;
    },

    /**
     * Combined similarity score using multiple methods
     * @param {string} query - User query
     * @param {Object} faq - FAQ object with question and keywords
     * @returns {number} Combined similarity score (0-1)
     */
    calculateSimilarity(query, faq) {
        const queryTokens = this.preprocess(query);
        const questionTokens = this.preprocess(faq.question);
        
        if (queryTokens.length === 0) return 0;

        // Calculate different similarity metrics
        const queryTF = this.createTFVector(queryTokens);
        const questionTF = this.createTFVector(questionTokens);
        
        const cosineSim = this.cosineSimilarity(queryTF, questionTF);
        const jaccardSim = this.jaccardSimilarity(queryTokens, questionTokens);
        const keywordSim = this.keywordMatchScore(queryTokens, faq.keywords || []);

        // Weighted combination
        // Keywords get highest weight as they're hand-picked
        const weights = {
            cosine: 0.3,
            jaccard: 0.2,
            keyword: 0.5
        };

        const combinedScore = 
            (cosineSim * weights.cosine) +
            (jaccardSim * weights.jaccard) +
            (keywordSim * weights.keyword);

        return combinedScore;
    },

    /**
     * Find best matching FAQ for a query
     * @param {string} query - User query
     * @param {Object[]} faqs - Array of FAQ objects
     * @param {number} threshold - Minimum similarity threshold
     * @returns {Object|null} Best match with score, or null if below threshold
     */
    findBestMatch(query, faqs, threshold = 0.15) {
        let bestMatch = null;
        let bestScore = 0;
        const allMatches = [];

        for (const faq of faqs) {
            const score = this.calculateSimilarity(query, faq);
            
            allMatches.push({ faq, score });
            
            if (score > bestScore) {
                bestScore = score;
                bestMatch = faq;
            }
        }

        // Sort all matches for debugging/alternative suggestions
        allMatches.sort((a, b) => b.score - a.score);

        if (bestScore >= threshold) {
            return {
                match: bestMatch,
                score: bestScore,
                confidence: this.getConfidenceLevel(bestScore),
                alternatives: allMatches.slice(1, 4).filter(m => m.score >= threshold * 0.5)
            };
        }

        return null;
    },

    /**
     * Get confidence level label based on score
     * @param {number} score - Similarity score
     * @returns {string} Confidence level
     */
    getConfidenceLevel(score) {
        if (score >= 0.6) return 'high';
        if (score >= 0.35) return 'medium';
        return 'low';
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = NLP;
}
