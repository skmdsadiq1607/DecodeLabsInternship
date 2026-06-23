/**
 * src/pipeline.js
 * 
 * PHASE 3 - OUTPUT: TOP-N LIST
 * Orchestrates the 4-step Ranking Pipeline: Ingestion, Scoring, Sorting, and Filtering.
 */

const path = require('path');
const { getUserProfile } = require('./ingestion');
const { buildVectors } = require('./vectorizer');
const { cosineSimilarity } = require('./similarity');

/**
 * Runs the 4-step recommendation pipeline.
 */
async function runPipeline() {
    const datasetPath = path.join(__dirname, '../data/raw_skills.csv');

    // STEP 1 - INGESTION: Get user profile
    const userProfile = await getUserProfile();

    // Vectorize user profile and dataset
    const { userVector, roleVectors } = buildVectors(userProfile, datasetPath);

    // STEP 2 - SCORING: Calculate similarity scores
    const scoredRoles = roleVectors.map(roleObj => {
        const score = cosineSimilarity(userVector, roleObj.vector);
        return {
            role: roleObj.role,
            skills: roleObj.skills,
            score: score
        };
    });

    // STEP 3 - SORTING: Sort by score descending
    scoredRoles.sort((a, b) => b.score - a.score);

    // STEP 4 - FILTERING: Slice the Top 3 results
    const topMatches = scoredRoles.slice(0, 3);

    // Display Output
    console.log('\n--- Recommendation Results ---');
    topMatches.forEach((match, index) => {
        const scoreFormatted = match.score.toFixed(2);
        const requiredSkills = match.skills.join(', ');

        console.log(`╔══════════════════════════════════════╗`);
        console.log(`║  #${index + 1} Match: ${match.role.padEnd(25)}║`);
        console.log(`║  Similarity Score: ${scoreFormatted.padEnd(20)}║`);
        
        // Handle long skill strings nicely in console (basic chunking to avoid overflowing the box if it gets too long, though we'll keep it simple as per instructions)
        let skillLine = `║  Required Skills: ${requiredSkills}`;
        if (skillLine.length > 39) {
            skillLine = skillLine.substring(0, 36) + '...';
        }
        console.log(skillLine.padEnd(39) + '║');
        console.log(`╚══════════════════════════════════════╝`);
    });
    
    console.log('\nPipeline completed successfully.');
}

module.exports = {
    runPipeline
};
