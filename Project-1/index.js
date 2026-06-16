/**
 * @file index.js
 * @description Phase 3: Output / Feedback Loop. The entry point of the application that orchestrates the chatbot loop.
 */

const readline = require('readline');
const { sanitize } = require('./utils');
const { getResponse } = require('./chatbot');

// Setup readline interface using standard built-in modules
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

/**
 * Prompts the user with a query and returns their input as a Promise.
 * 
 * @param {string} query - The prompt to display to the user.
 * @returns {Promise<string>} A promise that resolves with the user's input.
 */
function askQuestion(query) {
    return new Promise(resolve => rl.question(query, resolve));
}

/**
 * Prints the initial styled ASCII startup banner to the terminal.
 */
function printBanner() {
    console.log("╔══════════════════════════════════════╗");
    console.log("║   DecodeLabs AI Assistant v1.0       ║");
    console.log("║   Tech & Coding Help Bot             ║");
    console.log("║   Type 'help' to see topics          ║");
    console.log("║   Type 'exit' to quit                ║");
    console.log("╚══════════════════════════════════════╝");
    console.log();
}

/**
 * Runs the continuous main heartbeat loop of the chatbot.
 */
async function runChatbot() {
    printBanner();

    // The Kill Command triggers
    const exitTriggers = ["exit", "quit", "bye", "goodbye"];

    while (true) {
        const rawInput = await askQuestion("You: ");
        
        // Phase 1: Input & Sanitization
        const cleanInput = sanitize(rawInput);

        // Check for exit commands BEFORE processing
        if (exitTriggers.includes(cleanInput)) {
            // Try to get a farewell from knowledge base or fallback to a default
            let farewell = getResponse(cleanInput);
            if (farewell === "I'm not sure about that. Type 'help' to see available topics.") {
                farewell = "Goodbye! Keep building and keep learning.";
            }
            console.log(`Bot: ${farewell}`);
            process.exit(0);
        }

        // Phase 2: Process
        const reply = getResponse(cleanInput);

        // Phase 3: Output
        console.log(`Bot: ${reply}`);
    }
}

// Start the loop
runChatbot();
