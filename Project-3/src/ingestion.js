/**
 * src/ingestion.js
 * 
 * PHASE 1 - INPUT: USER STATE INGESTION
 * Accepts and validates user input via the terminal.
 * Normalizes inputs and handles cold starts if necessary.
 */

const readline = require('readline');
const { handleColdStart } = require('./coldStart');

/**
 * Prompts the user to enter their skills via the terminal.
 * Validates, normalizes, and removes duplicates.
 * Triggers cold start if no valid skills are provided.
 * 
 * @returns {Promise<Array<string>>} Resolves with a clean array of user skills.
 */
function getUserProfile() {
    return new Promise((resolve) => {
        const rl = readline.createInterface({
            input: process.stdin,
            output: process.stdout
        });

        console.log('\n==========================================================');
        console.log('  Welcome to Tech Stack Recommender');
        console.log('==========================================================\n');
        
        rl.question('Enter at least 3 skills separated by commas (e.g. python, sql, aws):\n> ', async (input) => {
            rl.close();

            // Process the input
            let rawSkills = input.split(',')
                .map(skill => skill.toLowerCase().trim())
                .filter(skill => skill.length > 0);
            
            // Remove duplicates
            let userProfile = [...new Set(rawSkills)];

            // Handle Cold Start if less than 1 valid skill is entered
            if (userProfile.length === 0) {
                userProfile = await handleColdStart();
            } else if (userProfile.length < 3) {
                console.log('\n[Warning]: You entered fewer than 3 skills, but we will proceed.');
            }

            console.log(`\n[Info] Cleaned User Profile: [${userProfile.join(', ')}]`);
            resolve(userProfile);
        });
    });
}

module.exports = {
    getUserProfile
};
