/**
 * src/vectorizer.js
 * 
 * PHASE 2 - PROCESS: SIMILARITY LOGIC (Vectorization)
 * Parses the raw skills dataset, builds a master vocabulary, 
 * and calculates the TF-IDF vectors for the roles and a binary vector for the user.
 */

const fs = require('fs');

/**
 * Parses the raw CSV file without external libraries.
 * @param {string} datasetPath - The path to the raw_skills.csv file.
 * @returns {Array<Object>} An array of role objects with role name and skills array.
 */
function parseCSV(datasetPath) {
    const rawData = fs.readFileSync(datasetPath, 'utf8');
    const lines = rawData.split('\n').map(line => line.trim()).filter(line => line.length > 0);
    
    // Skip the header
    const dataLines = lines.slice(1);
    
    const parsedData = [];
    
    for (const line of dataLines) {
        // Find the first comma separating role from skills
        const firstCommaIdx = line.indexOf(',');
        if (firstCommaIdx === -1) continue;
        
        const role = line.substring(0, firstCommaIdx).trim();
        // Remove quotes around skills if present
        let skillsStr = line.substring(firstCommaIdx + 1).trim();
        if (skillsStr.startsWith('"') && skillsStr.endsWith('"')) {
            skillsStr = skillsStr.substring(1, skillsStr.length - 1);
        }
        
        const skills = skillsStr.split(',').map(s => s.trim().toLowerCase()).filter(s => s.length > 0);
        parsedData.push({ role, skills });
    }
    
    return parsedData;
}

/**
 * Builds vectors for both the user and the roles based on a shared vocabulary.
 * Uses TF-IDF for the roles, and binary presence for the user.
 * 
 * @param {Array<string>} userProfile - The cleaned array of user skills.
 * @param {string} datasetPath - The path to the dataset.
 * @returns {Object} An object containing the user vector, the role vectors, and the original dataset.
 */
function buildVectors(userProfile, datasetPath) {
    const dataset = parseCSV(datasetPath);
    
    // 1. Build Master Vocabulary
    const vocabularySet = new Set();
    dataset.forEach(item => {
        item.skills.forEach(skill => vocabularySet.add(skill));
    });
    const vocabulary = Array.from(vocabularySet);
    
    // 2. Calculate IDF for each skill in vocabulary
    const totalRoles = dataset.length;
    const idfMap = {}; // skill -> IDF score
    
    vocabulary.forEach(skill => {
        let rolesContainingSkill = 0;
        dataset.forEach(item => {
            if (item.skills.includes(skill)) {
                rolesContainingSkill++;
            }
        });
        // IDF = Math.log(totalRoles / rolesContainingSkill)
        idfMap[skill] = Math.log(totalRoles / rolesContainingSkill);
    });
    
    // 3. Build Item Vectors (TF-IDF)
    const roleVectors = dataset.map(item => {
        const vector = [];
        const totalSkillsInRole = item.skills.length;
        
        vocabulary.forEach(skill => {
            let count = 0;
            if (item.skills.includes(skill)) {
                count = 1; // In this dataset, a skill appears once per role
            }
            
            const tf = count / totalSkillsInRole;
            const idf = idfMap[skill];
            const weight = tf * idf;
            
            vector.push(weight);
        });
        
        return {
            role: item.role,
            skills: item.skills,
            vector: vector
        };
    });
    
    // 4. Build User Vector (Binary based on presence in Vocabulary)
    const userVector = vocabulary.map(skill => {
        return userProfile.includes(skill) ? 1 : 0;
    });
    
    return {
        userVector,
        roleVectors
    };
}

module.exports = {
    buildVectors
};
