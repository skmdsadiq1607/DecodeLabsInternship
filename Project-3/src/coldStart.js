/**
 * src/coldStart.js
 * 
 * Handles cases where the user inputs 0 valid skills or skips the input phase.
 * Provides fallback strategies such as an onboarding survey or trending roles.
 */

const readline = require('readline');

/**
 * Strategy 2 - Trending Fallback.
 * Displays hardcoded popular picks if survey is skipped or invalid.
 * @returns {Array<string>} An array of fallback trending skills.
 */
function getTrendingSkills() {
    console.log('\n--- Trending Fallback ---');
    console.log('You did not provide skills. Falling back to trending roles: Full Stack Developer / DevOps.');
    return ['javascript', 'react', 'nodejs', 'aws', 'docker'];
}

/**
 * Handles the Cold Start problem.
 * Strategy 1 - Onboarding Survey.
 * Strategy 2 - Trending Fallback.
 * 
 * @returns {Promise<Array<string>>} Resolves with an array of skills chosen by the user.
 */
function handleColdStart() {
    return new Promise((resolve) => {
        const rl = readline.createInterface({
            input: process.stdin,
            output: process.stdout
        });

        console.log('\n--- Cold Start: Onboarding Survey ---');
        console.log('It seems you did not enter any skills.');
        console.log('Pick a category to get started:');
        console.log('1. Web Development (HTML, CSS, JS, React)');
        console.log('2. Data & AI (Python, SQL, Machine Learning)');
        console.log('3. Cloud & DevOps (AWS, Docker, Linux)');
        console.log('4. Skip (Use Trending Skills)');

        rl.question('\nEnter your choice (1-4): ', (answer) => {
            let userProfile = [];
            switch (answer.trim()) {
                case '1':
                    userProfile = ['html', 'css', 'javascript', 'react'];
                    break;
                case '2':
                    userProfile = ['python', 'sql', 'machine-learning'];
                    break;
                case '3':
                    userProfile = ['aws', 'docker', 'linux'];
                    break;
                default:
                    userProfile = getTrendingSkills();
                    break;
            }
            rl.close();
            resolve(userProfile);
        });
    });
}

module.exports = {
    handleColdStart
};
