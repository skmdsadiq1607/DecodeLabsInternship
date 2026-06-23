/**
 * index.js
 * 
 * Entry point for Project 3: AI Recommendation System.
 * It merely orchestrates and runs the pipeline.
 */

const { runPipeline } = require('./src/pipeline');

async function main() {
    try {
        await runPipeline();
    } catch (error) {
        console.error('An error occurred while running the recommendation system:', error);
    }
}

main();
