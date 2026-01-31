"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const juniorDevQuestions = [
    {
        question: 'What does HTML stand for?',
        a: 'Hyper Transfer Markup Language',
        b: 'High Text Markup Language',
        c: 'Hypertext Markup Language',
        d: 'Hypertext Machine Language',
        mmr: 50,
        tags: ["fundamentals", "web-development", "basics"]
    },
    {
        question: 'What is the primary purpose of CSS?',
        a: 'To add interactivity to web pages',
        b: 'To store data in databases',
        c: 'To style and layout web pages',
        d: 'To create server-side applications',
        mmr: 50,
        tags: ["fundamentals", "css", "web-development"]
    },
    {
        question: 'Which symbol is used for single-line comments in JavaScript?',
        a: '/* */',
        b: '<!-- -->',
        c: '//',
        d: '#',
        mmr: 40,
        tags: ["javascript", "syntax", "basics"]
    },
    {
        question: 'What does API stand for?',
        a: 'Advanced Programming Interface',
        b: 'Automated Programming Integration',
        c: 'Application Programming Interface',
        d: 'Application Process Integration',
        mmr: 60,
        tags: ["fundamentals", "architecture", "terminology"]
    },
    {
        question: 'What is Git primarily used for?',
        a: 'Database management',
        b: 'Graphic design',
        c: 'Version control',
        d: 'Web hosting',
        mmr: 70,
        tags: ["git", "tools", "version-control"]
    },
    {
        question: 'Which HTML tag is used to create a hyperlink?',
        a: '<link>',
        b: '<href>',
        c: '<a>',
        d: '<url>',
        mmr: 45,
        tags: ["html", "basics", "syntax"]
    },
    {
        question: 'What does SQL stand for?',
        a: 'Simple Query Language',
        b: 'System Query Language',
        c: 'Structured Query Language',
        d: 'Standard Query Language',
        mmr: 55,
        tags: ["database", "sql", "terminology"]
    },
    {
        question: 'Which of these is a JavaScript framework?',
        a: 'Django',
        b: 'Laravel',
        c: 'React',
        d: 'Flask',
        mmr: 65,
        tags: ["javascript", "frameworks", "frontend"]
    },
    {
        question: 'What is the correct way to declare a variable in JavaScript (ES6+)?',
        a: 'var x = 5;',
        b: 'variable x = 5;',
        c: 'let x = 5;',
        d: 'int x = 5;',
        mmr: 50,
        tags: ["javascript", "variables", "syntax"]
    },
    {
        question: 'What does JSON stand for?',
        a: 'JavaScript Object Number',
        b: 'Java Source Object Notation',
        c: 'JavaScript Object Notation',
        d: 'JavaScript Online Notation',
        mmr: 60,
        tags: ["json", "data-format", "terminology"]
    },
    {
        question: 'Which HTTP method is used to retrieve data from a server?',
        a: 'POST',
        b: 'PUT',
        c: 'GET',
        d: 'DELETE',
        mmr: 55,
        tags: ["http", "rest", "api"]
    },
    {
        question: 'What is the purpose of the <head> tag in HTML?',
        a: 'To display the main heading',
        b: 'To create a header section',
        c: 'To contain metadata and links to resources',
        d: 'To define the footer',
        mmr: 50,
        tags: ["html", "structure", "basics"]
    },
    {
        question: 'Which of these is NOT a primitive data type in JavaScript?',
        a: 'string',
        b: 'number',
        c: 'array',
        d: 'boolean',
        mmr: 60,
        tags: ["javascript", "data-types", "fundamentals"]
    },
    {
        question: 'What is the correct syntax for a CSS class selector?',
        a: '#classname',
        b: '*classname',
        c: '.classname',
        d: '@classname',
        mmr: 45,
        tags: ["css", "selectors", "syntax"]
    },
    {
        question: 'Which command is used to initialize a new Git repository?',
        a: 'git start',
        b: 'git create',
        c: 'git init',
        d: 'git new',
        mmr: 65,
        tags: ["git", "commands", "version-control"]
    },
    {
        question: 'What does DOM stand for?',
        a: 'Data Object Model',
        b: 'Digital Object Management',
        c: 'Document Object Model',
        d: 'Dynamic Object Method',
        mmr: 55,
        tags: ["javascript", "dom", "terminology"]
    },
    {
        question: 'Which symbol is used to access object properties in JavaScript?',
        a: '->',
        b: '::',
        c: '.',
        d: '#',
        mmr: 40,
        tags: ["javascript", "objects", "syntax"]
    },
    {
        question: 'What is the purpose of the "npm" command?',
        a: 'Network Protocol Manager',
        b: 'New Project Manager',
        c: 'Node Package Manager',
        d: 'Node Program Module',
        mmr: 70,
        tags: ["nodejs", "npm", "tools"]
    },
    {
        question: 'Which HTML tag is used to include JavaScript in a webpage?',
        a: '<js>',
        b: '<javascript>',
        c: '<script>',
        d: '<code>',
        mmr: 45,
        tags: ["html", "javascript", "basics"]
    },
    {
        question: 'What is the correct way to write a JavaScript function?',
        a: 'func myFunction() {}',
        b: 'def myFunction() {}',
        c: 'function myFunction() {}',
        d: 'fn myFunction() {}',
        mmr: 50,
        tags: ["javascript", "functions", "syntax"]
    },
    {
        question: 'Which CSS property is used to change text color?',
        a: 'text-color',
        b: 'font-color',
        c: 'color',
        d: 'text-style',
        mmr: 40,
        tags: ["css", "styling", "basics"]
    },
    {
        question: 'What does IDE stand for?',
        a: 'Internet Development Environment',
        b: 'Interactive Design Environment',
        c: 'Integrated Development Environment',
        d: 'Internal Development Engine',
        mmr: 55,
        tags: ["tools", "terminology", "fundamentals"]
    },
    {
        question: 'Which of these is a valid way to create an array in JavaScript?',
        a: 'let arr = array(1, 2, 3);',
        b: 'let arr = new Array{1, 2, 3};',
        c: 'let arr = [1, 2, 3];',
        d: 'let arr = (1, 2, 3);',
        mmr: 50,
        tags: ["javascript", "arrays", "syntax"]
    },
    {
        question: 'What is the purpose of the alt attribute in an <img> tag?',
        a: 'To set the image width',
        b: 'To link to another page',
        c: 'To provide alternative text for screen readers',
        d: 'To add a border to the image',
        mmr: 60,
        tags: ["html", "accessibility", "images"]
    },
    {
        question: 'Which operator is used for equality comparison in JavaScript?',
        a: '=',
        b: '==',
        c: '===',
        d: 'equals',
        mmr: 55,
        tags: ["javascript", "operators", "comparison"]
    },
    {
        question: 'What is the correct way to link an external CSS file in HTML?',
        a: '<style src="styles.css">',
        b: '<css href="styles.css">',
        c: '<link rel="stylesheet" href="styles.css">',
        d: '<stylesheet src="styles.css">',
        mmr: 50,
        tags: ["html", "css", "linking"]
    },
    {
        question: 'Which command is used to add files to the Git staging area?',
        a: 'git stage',
        b: 'git commit',
        c: 'git add',
        d: 'git push',
        mmr: 65,
        tags: ["git", "commands", "workflow"]
    },
    {
        question: 'What does the "console.log()" function do in JavaScript?',
        a: 'Creates a new variable',
        b: 'Deletes a file',
        c: 'Outputs information to the console',
        d: 'Saves data to localStorage',
        mmr: 45,
        tags: ["javascript", "debugging", "console"]
    },
    {
        question: 'Which HTML element is used to define an unordered list?',
        a: '<list>',
        b: '<ol>',
        c: '<ul>',
        d: '<dl>',
        mmr: 45,
        tags: ["html", "lists", "syntax"]
    },
    {
        question: 'What is the purpose of the "return" statement in a function?',
        a: 'To start a loop',
        b: 'To delete a variable',
        c: 'To send a value back from the function',
        d: 'To create a new function',
        mmr: 60,
        tags: ["functions", "programming", "fundamentals"]
    },
    {
        question: 'Which CSS property controls the spacing between elements?',
        a: 'spacing',
        b: 'padding',
        c: 'margin',
        d: 'border',
        mmr: 50,
        tags: ["css", "layout", "box-model"]
    },
    {
        question: 'What is localhost commonly represented as?',
        a: '192.168.1.1',
        b: '0.0.0.0',
        c: '127.0.0.1',
        d: '10.0.0.1',
        mmr: 55,
        tags: ["networking", "localhost", "fundamentals"]
    },
    {
        question: 'Which keyword is used to declare a constant in JavaScript?',
        a: 'constant',
        b: 'var',
        c: 'const',
        d: 'final',
        mmr: 50,
        tags: ["javascript", "constants", "syntax"]
    },
    {
        question: 'What is the correct syntax for an if statement in JavaScript?',
        a: 'if x == 5 then',
        b: 'if (x == 5):',
        c: 'if (x == 5) {}',
        d: 'if x == 5 {}',
        mmr: 50,
        tags: ["javascript", "conditionals", "syntax"]
    },
    {
        question: 'Which HTML tag is used for the largest heading?',
        a: '<heading>',
        b: '<h6>',
        c: '<h1>',
        d: '<header>',
        mmr: 40,
        tags: ["html", "headings", "basics"]
    },
    {
        question: 'What does CSS Box Model consist of?',
        a: 'header, body, footer',
        b: 'div, span, section',
        c: 'content, padding, border, margin',
        d: 'width, height, depth',
        mmr: 70,
        tags: ["css", "box-model", "layout"]
    },
    {
        question: 'Which method is used to add an element to the end of an array in JavaScript?',
        a: 'add()',
        b: 'append()',
        c: 'push()',
        d: 'insert()',
        mmr: 55,
        tags: ["javascript", "arrays", "methods"]
    },
    {
        question: 'What is the purpose of the <title> tag in HTML?',
        a: 'To create a heading on the page',
        b: 'To add a tooltip',
        c: 'To set the browser tab/window title',
        d: 'To define a footer title',
        mmr: 50,
        tags: ["html", "metadata", "basics"]
    },
    {
        question: 'Which of these is a valid CSS unit?',
        a: 'pt',
        b: 'cm',
        c: 'px',
        d: 'All of the above',
        mmr: 45,
        tags: ["css", "units", "measurements"]
    },
    {
        question: 'What does the "break" statement do in a loop?',
        a: 'Pauses the loop temporarily',
        b: 'Skips to the next iteration',
        c: 'Exits the loop entirely',
        d: 'Restarts the loop',
        mmr: 60,
        tags: ["programming", "loops", "control-flow"]
    },
    {
        question: 'Which HTTP status code indicates success?',
        a: '404',
        b: '500',
        c: '200',
        d: '301',
        mmr: 65,
        tags: ["http", "status-codes", "api"]
    },
    {
        question: 'What is the purpose of the "this" keyword in JavaScript?',
        a: 'To declare a variable',
        b: 'To import a module',
        c: 'To refer to the current object',
        d: 'To create a new class',
        mmr: 70,
        tags: ["javascript", "objects", "this-keyword"]
    },
    {
        question: 'Which CSS property is used to make text bold?',
        a: 'text-style: bold',
        b: 'text-weight: bold',
        c: 'font-weight: bold',
        d: 'font-style: bold',
        mmr: 45,
        tags: ["css", "typography", "styling"]
    },
    {
        question: 'What is a repository in Git?',
        a: 'A type of database',
        b: 'A web server',
        c: 'A storage location for project files and history',
        d: 'A programming language',
        mmr: 60,
        tags: ["git", "version-control", "fundamentals"]
    },
    {
        question: 'Which of these is used to iterate over an array in JavaScript?',
        a: 'foreach',
        b: 'iterate',
        c: 'for',
        d: 'loop',
        mmr: 55,
        tags: ["javascript", "loops", "arrays"]
    },
    {
        question: 'What is the correct way to write a comment in CSS?',
        a: '// comment',
        b: '<!-- comment -->',
        c: '/* comment */',
        d: '# comment',
        mmr: 40,
        tags: ["css", "comments", "syntax"]
    },
    {
        question: 'Which HTML attribute specifies a unique identifier for an element?',
        a: 'class',
        b: 'name',
        c: 'id',
        d: 'key',
        mmr: 50,
        tags: ["html", "attributes", "basics"]
    },
    {
        question: 'What does CRUD stand for in database operations?',
        a: 'Connect, Read, Upload, Delete',
        b: 'Create, Remove, Update, Display',
        c: 'Create, Read, Update, Delete',
        d: 'Copy, Read, Upload, Download',
        mmr: 70,
        tags: ["database", "crud", "terminology"]
    },
    {
        question: 'Which method converts a string to lowercase in JavaScript?',
        a: 'lower()',
        b: 'toLower()',
        c: 'toLowerCase()',
        d: 'lowercase()',
        mmr: 50,
        tags: ["javascript", "strings", "methods"]
    },
    {
        question: 'What is the purpose of the DOCTYPE declaration in HTML?',
        a: 'To import external documents',
        b: 'To define document type',
        c: 'To specify which version of HTML is being used',
        d: 'To set the character encoding',
        mmr: 60,
        tags: ["html", "doctype", "standards"]
    },
    {
        question: 'Which CSS property controls text alignment?',
        a: 'align',
        b: 'text-position',
        c: 'text-align',
        d: 'alignment',
        mmr: 40,
        tags: ["css", "text", "alignment"]
    },
    {
        question: 'What is the default port for HTTP?',
        a: '443',
        b: '8080',
        c: '80',
        d: '3000',
        mmr: 65,
        tags: ["networking", "http", "ports"]
    },
    {
        question: 'Which operator is used for string concatenation in JavaScript?',
        a: '&',
        b: '++',
        c: '+',
        d: '.',
        mmr: 45,
        tags: ["javascript", "strings", "operators"]
    },
    {
        question: 'What is the purpose of the <div> tag in HTML?',
        a: 'To divide numbers',
        b: 'To create a table',
        c: 'To define a division or section',
        d: 'To insert a divider line',
        mmr: 50,
        tags: ["html", "layout", "elements"]
    },
    {
        question: 'Which Git command is used to save changes to the repository?',
        a: 'git save',
        b: 'git push',
        c: 'git commit',
        d: 'git store',
        mmr: 65,
        tags: ["git", "commands", "workflow"]
    },
    {
        question: 'What does the "debugger" statement do in JavaScript?',
        a: 'Removes bugs from code',
        b: 'Logs errors to console',
        c: 'Pauses code execution for debugging',
        d: 'Tests the code automatically',
        mmr: 70,
        tags: ["javascript", "debugging", "tools"]
    },
    {
        question: 'Which HTML tag is used to create a line break?',
        a: '<break>',
        b: '<lb>',
        c: '<br>',
        d: '<newline>',
        mmr: 40,
        tags: ["html", "formatting", "basics"]
    },
    {
        question: 'What is the correct syntax for a CSS ID selector?',
        a: '.idname',
        b: '*idname',
        c: '#idname',
        d: '@idname',
        mmr: 45,
        tags: ["css", "selectors", "syntax"]
    },
    {
        question: 'Which method is used to remove the last element from an array in JavaScript?',
        a: 'remove()',
        b: 'delete()',
        c: 'pop()',
        d: 'removeLast()',
        mmr: 55,
        tags: ["javascript", "arrays", "methods"]
    },
    {
        question: 'What is the purpose of semantic HTML?',
        a: 'To make code run faster',
        b: 'To add styling',
        c: 'To give meaning to the structure of web content',
        d: 'To compress file size',
        mmr: 65,
        tags: ["html", "semantics", "best-practices"]
    },
    {
        question: 'Which CSS property is used to change background color?',
        a: 'bg-color',
        b: 'color-background',
        c: 'background-color',
        d: 'bgcolor',
        mmr: 40,
        tags: ["css", "background", "styling"]
    },
    {
        question: 'What does NaN stand for in JavaScript?',
        a: 'Null and Nothing',
        b: 'New Array Number',
        c: 'Not a Number',
        d: 'Number and Null',
        mmr: 60,
        tags: ["javascript", "data-types", "terminology"]
    },
    {
        question: 'Which HTML attribute is used to define inline styles?',
        a: 'css',
        b: 'class',
        c: 'style',
        d: 'styles',
        mmr: 50,
        tags: ["html", "css", "inline-styles"]
    },
    {
        question: 'What is the purpose of a "for" loop?',
        a: 'To make decisions',
        b: 'To define functions',
        c: 'To repeat code a specific number of times',
        d: 'To handle errors',
        mmr: 55,
        tags: ["programming", "loops", "control-flow"]
    },
    {
        question: 'Which method converts a string to an integer in JavaScript?',
        a: 'toInt()',
        b: 'number()',
        c: 'parseInt()',
        d: 'convertInt()',
        mmr: 55,
        tags: ["javascript", "type-conversion", "methods"]
    },
    {
        question: 'What is the correct way to create a JavaScript object?',
        a: 'let obj = (name: "John")',
        b: 'let obj = [name: "John"]',
        c: 'let obj = {name: "John"}',
        d: 'let obj = <name: "John">',
        mmr: 55,
        tags: ["javascript", "objects", "syntax"]
    },
    {
        question: 'Which CSS property is used to add space inside an element?',
        a: 'margin',
        b: 'spacing',
        c: 'padding',
        d: 'border',
        mmr: 50,
        tags: ["css", "box-model", "spacing"]
    },
    {
        question: 'What is the purpose of the <form> tag in HTML?',
        a: 'To format text',
        b: 'To create a table',
        c: 'To collect user input',
        d: 'To display images',
        mmr: 55,
        tags: ["html", "forms", "user-input"]
    },
    {
        question: 'Which logical operator represents "AND" in JavaScript?',
        a: '&',
        b: 'and',
        c: '&&',
        d: 'AND',
        mmr: 50,
        tags: ["javascript", "operators", "logic"]
    },
    {
        question: 'What does URL stand for?',
        a: 'Universal Resource Link',
        b: 'Unified Resource Locator',
        c: 'Uniform Resource Locator',
        d: 'Universal Reference Link',
        mmr: 50,
        tags: ["web", "terminology", "fundamentals"]
    },
    {
        question: 'Which HTML tag is used to create a table row?',
        a: '<row>',
        b: '<table-row>',
        c: '<tr>',
        d: '<td>',
        mmr: 50,
        tags: ["html", "tables", "syntax"]
    },
    {
        question: 'What is the purpose of the "else" statement?',
        a: 'To end a loop',
        b: 'To create a function',
        c: 'To specify code to run if condition is false',
        d: 'To declare a variable',
        mmr: 50,
        tags: ["programming", "conditionals", "control-flow"]
    },
    {
        question: 'Which CSS property controls the size of text?',
        a: 'text-size',
        b: 'text-height',
        c: 'font-size',
        d: 'size',
        mmr: 40,
        tags: ["css", "typography", "sizing"]
    },
    {
        question: 'What is a variable in programming?',
        a: 'A type of loop',
        b: 'A function parameter',
        c: 'A container for storing data values',
        d: 'A programming language',
        mmr: 45,
        tags: ["programming", "variables", "fundamentals"]
    },
    {
        question: 'Which method is used to find the length of a string in JavaScript?',
        a: 'size()',
        b: 'count()',
        c: 'length',
        d: 'getLength()',
        mmr: 50,
        tags: ["javascript", "strings", "properties"]
    },
    {
        question: 'What is the purpose of the <input> tag in HTML?',
        a: 'To display output',
        b: 'To import files',
        c: 'To create an input field for user data',
        d: 'To include external content',
        mmr: 55,
        tags: ["html", "forms", "input"]
    },
    {
        question: 'Which CSS property is used to make text italic?',
        a: 'text-style: italic',
        b: 'text-transform: italic',
        c: 'font-style: italic',
        d: 'font-variant: italic',
        mmr: 45,
        tags: ["css", "typography", "styling"]
    },
    {
        question: 'What does the "continue" statement do in a loop?',
        a: 'Exits the loop',
        b: 'Pauses the loop',
        c: 'Skips to the next iteration',
        d: 'Restarts the loop from beginning',
        mmr: 60,
        tags: ["programming", "loops", "control-flow"]
    },
    {
        question: 'Which Git command shows the current status of the repository?',
        a: 'git state',
        b: 'git info',
        c: 'git status',
        d: 'git check',
        mmr: 60,
        tags: ["git", "commands", "status"]
    },
    {
        question: 'What is the correct way to declare a function parameter in JavaScript?',
        a: 'function myFunc(param: string) {}',
        b: 'function myFunc[param] {}',
        c: 'function myFunc(param) {}',
        d: 'function myFunc<param> {}',
        mmr: 50,
        tags: ["javascript", "functions", "parameters"]
    },
    {
        question: 'Which HTML tag is used to embed an image?',
        a: '<image>',
        b: '<picture>',
        c: '<img>',
        d: '<src>',
        mmr: 45,
        tags: ["html", "images", "basics"]
    },
    {
        question: 'What does the "typeof" operator do in JavaScript?',
        a: 'Changes the type of a variable',
        b: 'Creates a new type',
        c: 'Returns the data type of a variable',
        d: 'Converts types',
        mmr: 55,
        tags: ["javascript", "operators", "data-types"]
    },
    {
        question: 'Which CSS property controls the visibility of an element?',
        a: 'show',
        b: 'hidden',
        c: 'display',
        d: 'visible',
        mmr: 50,
        tags: ["css", "visibility", "display"]
    },
    {
        question: 'What is the purpose of the "try-catch" block?',
        a: 'To create loops',
        b: 'To define functions',
        c: 'To handle errors',
        d: 'To declare variables',
        mmr: 70,
        tags: ["programming", "error-handling", "exceptions"]
    },
    {
        question: 'Which method adds an element to the beginning of an array?',
        a: 'addFirst()',
        b: 'prepend()',
        c: 'unshift()',
        d: 'insertFirst()',
        mmr: 60,
        tags: ["javascript", "arrays", "methods"]
    },
    {
        question: 'What is the default HTTP method for form submission?',
        a: 'PUT',
        b: 'POST',
        c: 'GET',
        d: 'SEND',
        mmr: 60,
        tags: ["http", "forms", "methods"]
    },
    {
        question: 'Which HTML tag defines a paragraph?',
        a: '<para>',
        b: '<text>',
        c: '<p>',
        d: '<paragraph>',
        mmr: 40,
        tags: ["html", "text", "basics"]
    },
    {
        question: 'What is the purpose of CSS flexbox?',
        a: 'To add animations',
        b: 'To change colors',
        c: 'To create flexible layouts',
        d: 'To import fonts',
        mmr: 70,
        tags: ["css", "flexbox", "layout"]
    },
    {
        question: 'Which operator is used for "not equal" in JavaScript?',
        a: '<>',
        b: '!=',
        c: '!==',
        d: 'not',
        mmr: 50,
        tags: ["javascript", "operators", "comparison"]
    },
    {
        question: 'What does the "hover" pseudo-class do in CSS?',
        a: 'Styles clicked elements',
        b: 'Styles focused elements',
        c: 'Styles elements when mouse is over them',
        d: 'Styles active elements',
        mmr: 55,
        tags: ["css", "pseudo-classes", "interactivity"]
    },
    {
        question: 'Which method joins all elements of an array into a string?',
        a: 'concat()',
        b: 'merge()',
        c: 'join()',
        d: 'combine()',
        mmr: 55,
        tags: ["javascript", "arrays", "methods"]
    },
    {
        question: 'What is the purpose of the <button> tag in HTML?',
        a: 'To create a link',
        b: 'To display text',
        c: 'To create a clickable button',
        d: 'To format content',
        mmr: 45,
        tags: ["html", "buttons", "interactivity"]
    },
    {
        question: 'Which CSS property adds a border around an element?',
        a: 'outline',
        b: 'edge',
        c: 'border',
        d: 'frame',
        mmr: 40,
        tags: ["css", "borders", "styling"]
    },
    {
        question: 'What is an array index?',
        a: 'The size of the array',
        b: 'The type of array',
        c: 'The position of an element in the array',
        d: 'The name of the array',
        mmr: 50,
        tags: ["programming", "arrays", "indexing"]
    },
    {
        question: 'Which HTML attribute specifies an alternative text for an image?',
        a: 'title',
        b: 'description',
        c: 'alt',
        d: 'text',
        mmr: 55,
        tags: ["html", "images", "accessibility"]
    },
    {
        question: 'What does the "new" keyword do in JavaScript?',
        a: 'Declares a variable',
        b: 'Imports a module',
        c: 'Creates a new object instance',
        d: 'Defines a function',
        mmr: 65,
        tags: ["javascript", "objects", "constructors"]
    },
    {
        question: 'Which CSS property controls the order of stacked elements?',
        a: 'layer',
        b: 'stack',
        c: 'z-index',
        d: 'position-order',
        mmr: 60,
        tags: ["css", "positioning", "z-index"]
    },
    {
        question: 'What is the purpose of a callback function?',
        a: 'To call back to the server',
        b: 'To undo operations',
        c: 'To be executed after another function completes',
        d: 'To restart the program',
        mmr: 75,
        tags: ["javascript", "callbacks", "async"]
    },
    {
        question: 'Which method converts an array to a string in JavaScript?',
        a: 'stringify()',
        b: 'convert()',
        c: 'toString()',
        d: 'asString()',
        mmr: 55,
        tags: ["javascript", "arrays", "conversion"]
    },
    {
        question: 'What is the purpose of the <label> tag in HTML forms?',
        a: 'To create a heading',
        b: 'To add a title',
        c: 'To define a label for an input element',
        d: 'To format text',
        mmr: 55,
        tags: ["html", "forms", "labels"]
    },
    {
        question: 'Which CSS property makes elements round?',
        a: 'circle',
        b: 'round',
        c: 'border-radius',
        d: 'corner-radius',
        mmr: 50,
        tags: ["css", "borders", "styling"]
    },
    {
        question: 'What does the "splice()" method do to an array?',
        a: 'Sorts the array',
        b: 'Reverses the array',
        c: 'Adds or removes elements',
        d: 'Copies the array',
        mmr: 65,
        tags: ["javascript", "arrays", "methods"]
    },
    {
        question: 'Which HTTP status code indicates "Not Found"?',
        a: '200',
        b: '500',
        c: '404',
        d: '403',
        mmr: 60,
        tags: ["http", "status-codes", "errors"]
    },
    {
        question: 'What is the purpose of the <span> tag in HTML?',
        a: 'To create a section',
        b: 'To add spacing',
        c: 'To inline-style a part of text',
        d: 'To create a span of pages',
        mmr: 55,
        tags: ["html", "inline-elements", "styling"]
    },
    {
        question: 'Which operator increments a value by 1 in JavaScript?',
        a: '+=1',
        b: '+1',
        c: '++',
        d: 'increment',
        mmr: 45,
        tags: ["javascript", "operators", "increment"]
    },
    {
        question: 'What is the purpose of the "src" attribute in HTML?',
        a: 'To set the source code',
        b: 'To search content',
        c: 'To specify the source file path',
        d: 'To create a section',
        mmr: 50,
        tags: ["html", "attributes", "resources"]
    },
    {
        question: 'Which CSS property controls the space between lines of text?',
        a: 'text-spacing',
        b: 'line-space',
        c: 'line-height',
        d: 'text-height',
        mmr: 55,
        tags: ["css", "typography", "spacing"]
    },
    {
        question: 'What does the "filter()" method do to an array?',
        a: 'Sorts the array',
        b: 'Removes all elements',
        c: 'Creates a new array with elements that pass a test',
        d: 'Counts the elements',
        mmr: 70,
        tags: ["javascript", "arrays", "methods"]
    },
    {
        question: 'Which HTML tag creates a dropdown list?',
        a: '<dropdown>',
        b: '<list>',
        c: '<select>',
        d: '<option>',
        mmr: 55,
        tags: ["html", "forms", "select"]
    },
    {
        question: 'What is the purpose of the "map()" method in JavaScript?',
        a: 'To find an element',
        b: 'To sort an array',
        c: 'To create a new array by transforming each element',
        d: 'To filter elements',
        mmr: 70,
        tags: ["javascript", "arrays", "methods"]
    },
    {
        question: 'Which CSS property changes the cursor appearance?',
        a: 'pointer',
        b: 'mouse',
        c: 'cursor',
        d: 'hover',
        mmr: 50,
        tags: ["css", "cursor", "interactivity"]
    },
    {
        question: 'What is the purpose of responsive web design?',
        a: 'To make websites load faster',
        b: 'To add animations',
        c: 'To make websites work on different screen sizes',
        d: 'To improve SEO',
        mmr: 70,
        tags: ["web-design", "responsive", "mobile"]
    },
    {
        question: 'Which method removes whitespace from both ends of a string?',
        a: 'strip()',
        b: 'clean()',
        c: 'trim()',
        d: 'cut()',
        mmr: 60,
        tags: ["javascript", "strings", "methods"]
    },
    {
        question: 'What does the "checked" attribute do in HTML?',
        a: 'Validates input',
        b: 'Disables input',
        c: 'Pre-selects a checkbox or radio button',
        d: 'Highlights text',
        mmr: 55,
        tags: ["html", "forms", "attributes"]
    },
    {
        question: 'Which CSS property controls text decoration like underline?',
        a: 'text-style',
        b: 'text-underline',
        c: 'text-decoration',
        d: 'text-format',
        mmr: 50,
        tags: ["css", "typography", "decoration"]
    },
    {
        question: 'What is the purpose of the "reduce()" method in JavaScript?',
        a: 'To decrease array size',
        b: 'To remove duplicates',
        c: 'To reduce an array to a single value',
        d: 'To minimize memory usage',
        mmr: 75,
        tags: ["javascript", "arrays", "methods"]
    },
    {
        question: 'Which HTML tag creates a numbered list?',
        a: '<nl>',
        b: '<list>',
        c: '<ol>',
        d: '<ul>',
        mmr: 45,
        tags: ["html", "lists", "ordered"]
    },
    {
        question: 'What does the "async" keyword do in JavaScript?',
        a: 'Makes code run faster',
        b: 'Synchronizes code',
        c: 'Declares an asynchronous function',
        d: 'Imports modules',
        mmr: 80,
        tags: ["javascript", "async", "promises"]
    },
    {
        question: 'Which CSS property controls element width?',
        a: 'size',
        b: 'length',
        c: 'width',
        d: 'w',
        mmr: 40,
        tags: ["css", "dimensions", "sizing"]
    },
    {
        question: 'What is the purpose of the "find()" method in JavaScript?',
        a: 'To count elements',
        b: 'To sort an array',
        c: 'To return the first element that matches a condition',
        d: 'To remove elements',
        mmr: 65,
        tags: ["javascript", "arrays", "methods"]
    },
    {
        question: 'Which HTML attribute makes an input field required?',
        a: 'mandatory',
        b: 'needed',
        c: 'required',
        d: 'validate',
        mmr: 55,
        tags: ["html", "forms", "validation"]
    },
    {
        question: 'What does CSS Grid allow you to do?',
        a: 'Create animations',
        b: 'Add borders',
        c: 'Create two-dimensional layouts',
        d: 'Import images',
        mmr: 75,
        tags: ["css", "grid", "layout"]
    },
    {
        question: 'Which method checks if an array includes a certain element?',
        a: 'contains()',
        b: 'has()',
        c: 'includes()',
        d: 'exists()',
        mmr: 60,
        tags: ["javascript", "arrays", "methods"]
    },
    {
        question: 'What is the purpose of the <nav> tag in HTML5?',
        a: 'To create a button',
        b: 'To add navigation',
        c: 'To define navigation links',
        d: 'To create a header',
        mmr: 60,
        tags: ["html5", "semantic", "navigation"]
    },
    {
        question: 'Which CSS property controls the opacity of an element?',
        a: 'visibility',
        b: 'transparent',
        c: 'opacity',
        d: 'alpha',
        mmr: 55,
        tags: ["css", "opacity", "transparency"]
    },
    {
        question: 'What does the "every()" method do to an array?',
        a: 'Counts all elements',
        b: 'Selects every element',
        c: 'Tests if all elements pass a condition',
        d: 'Copies every element',
        mmr: 70,
        tags: ["javascript", "arrays", "methods"]
    },
    {
        question: 'Which HTML tag defines the footer of a document?',
        a: '<bottom>',
        b: '<end>',
        c: '<footer>',
        d: '<foot>',
        mmr: 55,
        tags: ["html5", "semantic", "footer"]
    },
    {
        question: 'What is the purpose of CSS transitions?',
        a: 'To change colors',
        b: 'To import styles',
        c: 'To animate changes to CSS properties',
        d: 'To validate code',
        mmr: 70,
        tags: ["css", "transitions", "animations"]
    },
    {
        question: 'Which method reverses the order of elements in an array?',
        a: 'backward()',
        b: 'flip()',
        c: 'reverse()',
        d: 'invert()',
        mmr: 55,
        tags: ["javascript", "arrays", "methods"]
    },
    {
        question: 'What does the "placeholder" attribute do in HTML?',
        a: 'Sets default value',
        b: 'Validates input',
        c: 'Displays hint text in input field',
        d: 'Makes field required',
        mmr: 50,
        tags: ["html", "forms", "attributes"]
    },
    {
        question: 'Which CSS property controls how items are aligned along the main axis in flexbox?',
        a: 'align-items',
        b: 'flex-align',
        c: 'justify-content',
        d: 'flex-justify',
        mmr: 70,
        tags: ["css", "flexbox", "alignment"]
    },
    {
        question: 'What does the "some()" method do to an array?',
        a: 'Returns some elements',
        b: 'Counts elements',
        c: 'Tests if at least one element passes a condition',
        d: 'Removes some elements',
        mmr: 70,
        tags: ["javascript", "arrays", "methods"]
    },
    {
        question: 'Which HTML tag defines the main content of a document?',
        a: '<content>',
        b: '<body>',
        c: '<main>',
        d: '<section>',
        mmr: 55,
        tags: ["html5", "semantic", "structure"]
    },
    {
        question: 'What is the purpose of CSS media queries?',
        a: 'To play media files',
        b: 'To import images',
        c: 'To apply styles based on device characteristics',
        d: 'To create animations',
        mmr: 75,
        tags: ["css", "media-queries", "responsive"]
    },
    {
        question: 'Which method sorts the elements of an array?',
        a: 'order()',
        b: 'arrange()',
        c: 'sort()',
        d: 'organize()',
        mmr: 60,
        tags: ["javascript", "arrays", "methods"]
    },
    {
        question: 'What does the "disabled" attribute do in HTML?',
        a: 'Hides an element',
        b: 'Deletes an element',
        c: 'Disables an input element',
        d: 'Makes element transparent',
        mmr: 50,
        tags: ["html", "forms", "attributes"]
    },
    {
        question: 'Which CSS property controls the alignment of flex items on the cross axis?',
        a: 'justify-content',
        b: 'flex-cross',
        c: 'align-items',
        d: 'cross-align',
        mmr: 70,
        tags: ["css", "flexbox", "alignment"]
    },
    {
        question: 'What does the "slice()" method do to an array?',
        a: 'Cuts the array in half',
        b: 'Deletes elements',
        c: 'Returns a shallow copy of a portion of an array',
        d: 'Splits into multiple arrays',
        mmr: 65,
        tags: ["javascript", "arrays", "methods"]
    },
    {
        question: 'Which HTML tag is used to define an article?',
        a: '<content>',
        b: '<post>',
        c: '<article>',
        d: '<text>',
        mmr: 60,
        tags: ["html5", "semantic", "structure"]
    },
    {
        question: 'What is the purpose of the "transform" property in CSS?',
        a: 'To change colors',
        b: 'To import files',
        c: 'To apply 2D or 3D transformations',
        d: 'To validate styles',
        mmr: 70,
        tags: ["css", "transform", "animations"]
    },
    {
        question: 'Which method finds the index of an element in an array?',
        a: 'findIndex()',
        b: 'position()',
        c: 'indexOf()',
        d: 'getIndex()',
        mmr: 60,
        tags: ["javascript", "arrays", "methods"]
    },
    {
        question: 'What does the "readonly" attribute do in HTML?',
        a: 'Hides the input',
        b: 'Validates the input',
        c: 'Makes the input field read-only',
        d: 'Changes text color',
        mmr: 55,
        tags: ["html", "forms", "attributes"]
    },
    {
        question: 'Which CSS property controls the direction of flex items?',
        a: 'flex-way',
        b: 'direction',
        c: 'flex-direction',
        d: 'flex-flow',
        mmr: 65,
        tags: ["css", "flexbox", "layout"]
    },
    {
        question: 'What does the "concat()" method do to arrays?',
        a: 'Counts elements',
        b: 'Sorts elements',
        c: 'Merges two or more arrays',
        d: 'Removes elements',
        mmr: 60,
        tags: ["javascript", "arrays", "methods"]
    },
    {
        question: 'Which HTML tag defines a section in a document?',
        a: '<div>',
        b: '<part>',
        c: '<section>',
        d: '<segment>',
        mmr: 55,
        tags: ["html5", "semantic", "structure"]
    },
    {
        question: 'What is the purpose of the "box-shadow" property in CSS?',
        a: 'To create borders',
        b: 'To change colors',
        c: 'To add shadow effects to elements',
        d: 'To hide elements',
        mmr: 60,
        tags: ["css", "effects", "shadows"]
    },
    {
        question: 'Which method checks if a variable is an array?',
        a: 'typeof',
        b: 'isArray',
        c: 'Array.isArray()',
        d: 'checkArray()',
        mmr: 65,
        tags: ["javascript", "arrays", "validation"]
    },
    {
        question: 'What does the "maxlength" attribute do in HTML?',
        a: 'Sets minimum length',
        b: 'Validates format',
        c: 'Limits the number of characters',
        d: 'Sets field width',
        mmr: 55,
        tags: ["html", "forms", "validation"]
    },
    {
        question: 'Which CSS property controls whether flex items wrap?',
        a: 'flex-break',
        b: 'wrap',
        c: 'flex-wrap',
        d: 'flex-line',
        mmr: 65,
        tags: ["css", "flexbox", "layout"]
    },
    {
        question: 'What does the "fill()" method do to an array?',
        a: 'Adds elements',
        b: 'Removes empty slots',
        c: 'Fills elements with a static value',
        d: 'Counts elements',
        mmr: 65,
        tags: ["javascript", "arrays", "methods"]
    },
    {
        question: 'Which HTML tag defines an aside content?',
        a: '<side>',
        b: '<extra>',
        c: '<aside>',
        d: '<sidebar>',
        mmr: 60,
        tags: ["html5", "semantic", "structure"]
    },
    {
        question: 'What is the purpose of CSS animations?',
        a: 'To load images',
        b: 'To validate styles',
        c: 'To create keyframe-based animations',
        d: 'To import fonts',
        mmr: 75,
        tags: ["css", "animations", "keyframes"]
    },
    {
        question: 'Which method creates a new array with a specified length?',
        a: 'new Array[]',
        b: 'createArray()',
        c: 'Array(length)',
        d: 'makeArray()',
        mmr: 60,
        tags: ["javascript", "arrays", "creation"]
    },
    {
        question: 'What does the "autocomplete" attribute do in HTML?',
        a: 'Validates input',
        b: 'Fills text automatically',
        c: 'Enables or disables autocomplete',
        d: 'Completes forms',
        mmr: 60,
        tags: ["html", "forms", "attributes"]
    },
    {
        question: 'Which CSS property sets the order of flex items?',
        a: 'position',
        b: 'sequence',
        c: 'order',
        d: 'flex-order',
        mmr: 65,
        tags: ["css", "flexbox", "ordering"]
    },
    {
        question: 'What does the "flat()" method do to an array?',
        a: 'Removes all elements',
        b: 'Sorts elements',
        c: 'Flattens nested arrays',
        d: 'Makes array horizontal',
        mmr: 70,
        tags: ["javascript", "arrays", "methods"]
    },
    {
        question: 'Which HTML tag defines header content?',
        a: '<top>',
        b: '<head>',
        c: '<header>',
        d: '<title>',
        mmr: 55,
        tags: ["html5", "semantic", "structure"]
    },
    {
        question: 'What is localStorage in web development?',
        a: 'A local server',
        b: 'A database',
        c: 'A way to store data in the browser',
        d: 'A file system',
        mmr: 70,
        tags: ["javascript", "storage", "browser"]
    },
    {
        question: 'Which method repeats a string a specified number of times?',
        a: 'duplicate()',
        b: 'multiply()',
        c: 'repeat()',
        d: 'replicate()',
        mmr: 60,
        tags: ["javascript", "strings", "methods"]
    },
    {
        question: 'What does the "pattern" attribute do in HTML?',
        a: 'Adds styling patterns',
        b: 'Creates patterns',
        c: 'Specifies a regex for input validation',
        d: 'Sets background patterns',
        mmr: 70,
        tags: ["html", "forms", "validation"]
    },
    {
        question: 'Which CSS property controls how items grow in flexbox?',
        a: 'flex-size',
        b: 'flex-expand',
        c: 'flex-grow',
        d: 'grow',
        mmr: 70,
        tags: ["css", "flexbox", "sizing"]
    },
    {
        question: 'What does the "from()" method do with arrays?',
        a: 'Imports arrays',
        b: 'Copies arrays',
        c: 'Creates an array from an array-like object',
        d: 'Starts from an index',
        mmr: 70,
        tags: ["javascript", "arrays", "methods"]
    }
];
exports.default = juniorDevQuestions;
