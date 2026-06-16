/**
 * @file utils.js
 * @description Phase 1: Input & Sanitization. Contains helper functions to sanitize raw user input.
 */

/**
 * Sanitizes the raw user input by converting it to lowercase and removing leading/trailing whitespace.
 * 
 * @param {string} rawInput - The raw string input from the user.
 * @returns {string} The sanitized input string.
 */
function sanitize(rawInput) {
    if (typeof rawInput !== 'string') return '';
    return rawInput.toLowerCase().trim();
}

module.exports = { sanitize };
