# Project 3: AI Recommendation System — a Tech Stack Recommender

This is a comprehensive tech stack recommendation system built in Node.js using **Content-Based Filtering** with **TF-IDF** and **Cosine Similarity**. The system recommends the best-fitting job roles based on a user's inputted skill set.

## Folder Structure
```
tech-recommender/
├── src/
│   ├── ingestion.js       ← Phase 1: accepts & validates user input
│   ├── vectorizer.js      ← TF-IDF weight calculator
│   ├── similarity.js      ← Cosine similarity engine
│   ├── pipeline.js        ← Orchestrates all 4 pipeline steps
│   └── coldStart.js       ← Cold start fallback handler
├── data/
│   └── raw_skills.csv     ← Dataset: job roles with skill tags
├── index.js               ← Entry point, runs the full system
├── package.json           ← Project metadata
└── README.md              ← Full documentation
```

## How to Run
Ensure you have Node.js installed.
1. Navigate to the `tech-recommender` directory.
2. Run the application:
```bash
node index.js
```

## Architecture Explanation

### Content-Based vs Collaborative Filtering
We chose **Content-Based Filtering (CBF)** over Collaborative Filtering because our recommendation relies purely on the attributes (skills) of the items (job roles) and the preferences (skills) of the user. Collaborative Filtering would require a vast dataset of other users' behaviors and interactions, which we don't need or have in this scenario. CBF works well for pure feature-matching.

### IPO Model
The system strictly follows the Input-Process-Output (IPO) model:
1. **INPUT (Phase 1):** Ingest and normalize user state (skills) via terminal prompt. Handled in `ingestion.js`.
2. **PROCESS (Phase 2):** Process data by vectorizing items/user profiles and calculating similarity. Handled in `vectorizer.js` and `similarity.js`.
3. **OUTPUT (Phase 3):** Rank the matches and output the Top-N list. Handled in `pipeline.js`.

### TF-IDF Formula
TF-IDF (Term Frequency-Inverse Document Frequency) ensures that rare, highly specialized skills carry more weight than common skills (like 'javascript' or 'git').

- **TF (Term Frequency):** `(count of skill in role) / (total skills in role)`
- **IDF (Inverse Document Frequency):** `Math.log(totalRoles / rolesContainingSkill)`
- **Weight:** `TF * IDF`

*Example:* If "tensorflow" appears in 2 out of 12 roles, and the AI Engineer role has 7 skills in total:
- TF for tensorflow in AI Engineer = 1/7
- IDF for tensorflow = Math.log(12/2) = ~1.79
- Weight = 1/7 * 1.79 = ~0.25

### Cosine Similarity Formula
Cosine similarity measures the cosine of the angle between two multi-dimensional vectors.
- **Formula:** `cos(θ) = (A · B) / (||A|| × ||B||)`
where `A·B` is the dot product of the two vectors, and `||A||` is the magnitude.

*Example:* It provides a normalized score from 0.0 (no overlap) to 1.0 (perfect match) regardless of the absolute magnitude of the user's vector compared to the item's vector.

### The 4-Step Pipeline
The orchestration in `pipeline.js` executes exactly 4 steps:
1. **INGESTION:** Get the cleaned user profile array.
2. **SCORING:** Loop through every job role, compute its cosine similarity against the user vector.
3. **SORTING:** Sort the roles descending based on their similarity score.
4. **FILTERING:** Slice the results to return only the Top 3 matches.

### Cold Start Problem & Bypass Strategies
The "Cold Start" problem occurs when a new user interacts with a recommendation system but provides zero data (0 skills entered). This is handled in `coldStart.js` via:
1. **Strategy 1 (Onboarding Survey):** Prompt the user to select from broad categories (e.g., Web Dev, Data, Cloud) to instantly generate a seed profile.
2. **Strategy 2 (Trending Fallback):** If they skip the survey, default to trending, universally applicable skills (e.g., javascript, react, aws).

## How to Extend
To add new job roles, simply append a new line to `data/raw_skills.csv` using the format:
`Role Name,"skill1,skill2,skill3"`

The `vectorizer.js` dynamically recalculates the master vocabulary and all TF-IDF weights automatically upon the next execution.
