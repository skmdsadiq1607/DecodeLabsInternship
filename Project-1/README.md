# Rule-Based AI Chatbot — DecodeLabs Intern Project 1

A complete Rule-Based AI Chatbot built from scratch in Node.js. It operates as a Professional AI Assistant within the Tech & Coding domain, avoiding external libraries and following strict architectural guidelines.

## Folder Structure

```
Project1/
├── chatbot.js         ← core chatbot logic (IPO engine)
├── knowledgeBase.js   ← all intents stored as a Map/dictionary
├── utils.js           ← sanitize() helper function
├── index.js           ← entry point, runs the chatbot loop
├── package.json       ← name: "ai-chatbot", version: "1.0.0"
└── README.md          ← setup and usage instructions
```

## How to Run

1. Ensure you have Node.js installed.
2. Navigate to the `Project1` directory in your terminal.
3. Run the application:
   ```bash
   node index.js
   ```

## How to Add New Intents

The bot's intelligence is dictionary-driven. To add new intents or knowledge:
1. Open `knowledgeBase.js`.
2. Add a new array pair to the `Map` initialization block, containing your trigger phrase (all lowercase and trimmed) and the bot's response.
   ```javascript
   ["my new intent", "My new response."]
   ```
3. Save the file and restart the bot.

## Architecture: The IPO Model

This project is built strictly following the Input-Process-Output (IPO) model:

- **Phase 1: Input & Sanitization (`utils.js`)**: Raw user input is captured via Node's built-in `readline` module. It is then sanitized by converting to lowercase and stripping whitespace to ensure consistent matching.
- **Phase 2: Process / Logic Engine (`chatbot.js` & `knowledgeBase.js`)**: **Dictionary O(1) vs IF-ELIF O(n)**: The chatbot explicitly avoids linear if-elif ladders (which possess O(n) complexity and are considered an anti-pattern for large conditions). Instead, it implements a hash-map/dictionary lookup using JavaScript's `Map`. This guarantees O(1) constant time lookup to instantly retrieve the appropriate response regardless of the knowledge base size.
- **Phase 3: Output / Feedback Loop (`index.js`)**: A continuous `while(true)` loop keeps the program running. It handles exit commands interceptively and continually outputs bot replies back to the terminal.
