/**
 * @file chatbot.js
 * @description Phase 2: Process / The Logic Engine. Contains the core chatbot logic to fetch responses using O(1) lookup.
 */

const knowledgeBase = require('./knowledgeBase');

/**
 * Retrieves the appropriate bot response for a given sanitized user input.
 * Utilizes the dictionary's .get() pattern for O(1) lookup, avoiding if-elif ladders.
 * 
 * @param {string} sanitizedInput - The sanitized string input from the user.
 * @returns {string} The bot's response or a fallback message if the intent is not recognized.
 */
function getResponse(sanitizedInput) {
    const fallbackMessage = "I'm not sure about that. Type 'help' to see available topics.";
    return knowledgeBase.get(sanitizedInput) ?? fallbackMessage;
}

module.exports = { getResponse };
