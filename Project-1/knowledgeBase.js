/**
 * @file knowledgeBase.js
 * @description Phase 2: Process / The Logic Engine. Exports a Map containing all intents and their corresponding responses.
 */

/**
 * A dictionary (Map) of sanitized user intents to their bot responses.
 * Provides O(1) lookup time complexity.
 * 
 * @type {Map<string, string>}
 */
const intents = new Map([
    ["hello", "Hello! I am your Tech Assistant. How can I help you today?"],
    ["hi", "Hi there! Ready to help with your coding questions."],
    ["hey", "Hey! What tech problem can I solve for you?"],
    ["bye", "Goodbye! Keep building and keep learning."],
    ["goodbye", "See you next time. Happy coding!"],
    
    // AI
    ["ai", "AI is the simulation of human intelligence by machines using logic, data, and algorithms."],
    ["what is ai", "AI is the simulation of human intelligence by machines using logic, data, and algorithms."],
    ["whats ai", "AI is the simulation of human intelligence by machines using logic, data, and algorithms."],
    ["what's ai", "AI is the simulation of human intelligence by machines using logic, data, and algorithms."],
    
    // Variable
    ["variable", "A variable is a named container that stores a value in memory. Example in JS: const name = 'DecodeLabs';"],
    ["what is a variable", "A variable is a named container that stores a value in memory. Example in JS: const name = 'DecodeLabs';"],
    ["whats a variable", "A variable is a named container that stores a value in memory. Example in JS: const name = 'DecodeLabs';"],
    ["what's a variable", "A variable is a named container that stores a value in memory. Example in JS: const name = 'DecodeLabs';"],
    
    // Loop
    ["loop", "A loop repeats a block of code. Types: for, while, do-while. Example: while(true) keeps running forever."],
    ["what is a loop", "A loop repeats a block of code. Types: for, while, do-while. Example: while(true) keeps running forever."],
    ["whats a loop", "A loop repeats a block of code. Types: for, while, do-while. Example: while(true) keeps running forever."],
    ["what's a loop", "A loop repeats a block of code. Types: for, while, do-while. Example: while(true) keeps running forever."],
    
    // API
    ["api", "An API (Application Programming Interface) lets two systems communicate. REST APIs use HTTP methods like GET and POST."],
    ["what is an api", "An API (Application Programming Interface) lets two systems communicate. REST APIs use HTTP methods like GET and POST."],
    ["whats an api", "An API (Application Programming Interface) lets two systems communicate. REST APIs use HTTP methods like GET and POST."],
    ["what's an api", "An API (Application Programming Interface) lets two systems communicate. REST APIs use HTTP methods like GET and POST."],
    
    // Node
    ["node", "Node.js is a JavaScript runtime built on Chrome's V8 engine. It lets you run JS outside the browser."],
    ["what is node", "Node.js is a JavaScript runtime built on Chrome's V8 engine. It lets you run JS outside the browser."],
    ["whats node", "Node.js is a JavaScript runtime built on Chrome's V8 engine. It lets you run JS outside the browser."],
    ["what's node", "Node.js is a JavaScript runtime built on Chrome's V8 engine. It lets you run JS outside the browser."],
    
    // Function
    ["function", "A function is a reusable block of code. Example: function greet() { return 'Hello!'; }"],
    ["what is a function", "A function is a reusable block of code. Example: function greet() { return 'Hello!'; }"],
    ["whats a function", "A function is a reusable block of code. Example: function greet() { return 'Hello!'; }"],
    ["what's a function", "A function is a reusable block of code. Example: function greet() { return 'Hello!'; }"],

    // HTML
    ["html", "HTML (HyperText Markup Language) is the standard language for creating web pages. It defines the structure of web content."],
    ["what is html", "HTML (HyperText Markup Language) is the standard language for creating web pages. It defines the structure of web content."],
    ["whats html", "HTML (HyperText Markup Language) is the standard language for creating web pages. It defines the structure of web content."],
    ["what's html", "HTML (HyperText Markup Language) is the standard language for creating web pages. It defines the structure of web content."],

    // CSS
    ["css", "CSS (Cascading Style Sheets) is used to style and layout web pages, including colors, fonts, and positioning."],
    ["what is css", "CSS (Cascading Style Sheets) is used to style and layout web pages, including colors, fonts, and positioning."],
    ["whats css", "CSS (Cascading Style Sheets) is used to style and layout web pages, including colors, fonts, and positioning."],
    ["what's css", "CSS (Cascading Style Sheets) is used to style and layout web pages, including colors, fonts, and positioning."],

    // JavaScript
    ["javascript", "JavaScript is a versatile programming language primarily used for adding interactivity to web pages."],
    ["js", "JavaScript is a versatile programming language primarily used for adding interactivity to web pages."],
    ["what is javascript", "JavaScript is a versatile programming language primarily used for adding interactivity to web pages."],
    ["what is js", "JavaScript is a versatile programming language primarily used for adding interactivity to web pages."],

    // Database
    ["database", "A database is an organized collection of structured information or data, typically stored electronically in a computer system."],
    ["what is a database", "A database is an organized collection of structured information or data, typically stored electronically in a computer system."],
    ["db", "A database is an organized collection of structured information or data, typically stored electronically in a computer system."],

    // SQL
    ["sql", "SQL (Structured Query Language) is a standard language used to communicate with relational databases like MySQL or PostgreSQL."],
    ["what is sql", "SQL (Structured Query Language) is a standard language used to communicate with relational databases like MySQL or PostgreSQL."],
    ["whats sql", "SQL (Structured Query Language) is a standard language used to communicate with relational databases like MySQL or PostgreSQL."],

    // Git
    ["git", "Git is a distributed version control system that tracks changes in any set of computer files, usually used for coordinating work among programmers."],
    ["what is git", "Git is a distributed version control system that tracks changes in any set of computer files, usually used for coordinating work among programmers."],
    ["whats git", "Git is a distributed version control system that tracks changes in any set of computer files, usually used for coordinating work among programmers."],

    // JSON
    ["json", "JSON (JavaScript Object Notation) is a lightweight data-interchange format that is easy for humans to read and write and easy for machines to parse."],
    ["what is json", "JSON (JavaScript Object Notation) is a lightweight data-interchange format that is easy for humans to read and write and easy for machines to parse."],
    ["whats json", "JSON (JavaScript Object Notation) is a lightweight data-interchange format that is easy for humans to read and write and easy for machines to parse."],

    // OOP
    ["oop", "OOP (Object-Oriented Programming) is a programming paradigm based on the concept of 'objects', which can contain data and code."],
    ["what is oop", "OOP (Object-Oriented Programming) is a programming paradigm based on the concept of 'objects', which can contain data and code."],
    ["whats oop", "OOP (Object-Oriented Programming) is a programming paradigm based on the concept of 'objects', which can contain data and code."],

    // Promise
    ["promise", "A Promise in JavaScript represents the eventual completion (or failure) of an asynchronous operation and its resulting value."],
    ["what is a promise", "A Promise in JavaScript represents the eventual completion (or failure) of an asynchronous operation and its resulting value."],
    ["whats a promise", "A Promise in JavaScript represents the eventual completion (or failure) of an asynchronous operation and its resulting value."],

    // React
    ["react", "React is a free and open-source front-end JavaScript library for building user interfaces based on UI components."],
    ["what is react", "React is a free and open-source front-end JavaScript library for building user interfaces based on UI components."],
    ["whats react", "React is a free and open-source front-end JavaScript library for building user interfaces based on UI components."],

    ["help", "Available topics: ai, variable, loop, api, node, function, html, css, javascript, database, sql, git, json, oop, promise, react. Just type your question!"]
]);

module.exports = intents;
