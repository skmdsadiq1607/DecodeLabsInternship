/**
 * src/similarity.js
 * 
 * Implements the Cosine Similarity formula to compare two vectors.
 */

/**
 * Calculates the Cosine Similarity between two vectors A and B.
 * Formula: cos(θ) = (A · B) / (||A|| × ||B||)
 * 
 * @param {Array<number>} vectorA - The first vector (e.g., user vector).
 * @param {Array<number>} vectorB - The second vector (e.g., role vector).
 * @returns {number} The similarity score between 0 and 1.
 */
function cosineSimilarity(vectorA, vectorB) {
    if (vectorA.length !== vectorB.length || vectorA.length === 0) {
        return 0;
    }

    let dotProduct = 0;
    let magnitudeA = 0;
    let magnitudeB = 0;

    for (let i = 0; i < vectorA.length; i++) {
        dotProduct += vectorA[i] * vectorB[i];
        magnitudeA += vectorA[i] * vectorA[i];
        magnitudeB += vectorB[i] * vectorB[i];
    }

    magnitudeA = Math.sqrt(magnitudeA);
    magnitudeB = Math.sqrt(magnitudeB);

    if (magnitudeA === 0 || magnitudeB === 0) {
        return 0; // Prevent division by zero
    }

    return dotProduct / (magnitudeA * magnitudeB);
}

module.exports = {
    cosineSimilarity
};
