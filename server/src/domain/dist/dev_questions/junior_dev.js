"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const juniorDevQuestions = [
    {
        question: 'What does HTML stand for?',
        a: 'Hyper Transfer Markup Language System',
        b: 'High Text Machine Language',
        c: 'Hypertext Markup Language',
        d: 'Hyperlink and Text Markup Language',
        mmr: 50,
        tags: ["Web Fundamentals & Syntax"]
    },
    {
        question: 'What is the primary purpose of CSS?',
        a: 'To add interactivity to web pages',
        b: 'To manage database connections',
        c: 'To style and layout web pages',
        d: 'To control page appearance',
        mmr: 50,
        tags: ["Web Fundamentals & Syntax", "Styling & Layout"]
    },
    {
        question: 'Which symbol is used for single-line comments in JavaScript?',
        a: '/* comment block */',
        b: '<!-- html comment -->',
        c: '//',
        d: '-- double dash',
        mmr: 40,
        tags: ["Web Fundamentals & Syntax", "Core Programming Concepts"]
    },
    {
        question: 'What does API stand for?',
        a: 'Advanced Programming Interface Standard',
        b: 'Automated Programming Integration',
        c: 'Application Programming Interface',
        d: 'Application Protocol Interface',
        mmr: 60,
        tags: ["Web Fundamentals & Syntax"]
    },
    {
        question: 'What is Git primarily used for?',
        a: 'Compiling code automatically',
        b: 'Creating project documentation',
        c: 'Version control',
        d: 'Code collaboration',
        mmr: 70,
        tags: ["Developer Tools & Workflow"]
    },
    {
        question: 'Which HTML tag is used to create a hyperlink?',
        a: 'The hyperlink anchor tag',
        b: 'The <link> element',
        c: '<a>',
        d: '<url>',
        mmr: 45,
        tags: ["Web Fundamentals & Syntax"]
    },
    {
        question: 'What does SQL stand for?',
        a: 'Structured Query Language Standard',
        b: 'Simple Query Language',
        c: 'Structured Query Language',
        d: 'Sequential Query Language',
        mmr: 55,
        tags: ["Web Fundamentals & Syntax"]
    },
    {
        question: 'Which of these is a JavaScript framework?',
        a: 'Python is a framework',
        b: 'Django web framework',
        c: 'React',
        d: 'Node.js',
        mmr: 65,
        tags: ["Web Fundamentals & Syntax"]
    },
    {
        question: 'What is the correct way to declare a variable in JavaScript (ES6+)?',
        a: 'declare x = 5; statement',
        b: 'variable x = 5; keyword',
        c: 'let x = 5;',
        d: 'var x = 5;',
        mmr: 50,
        tags: ["Web Fundamentals & Syntax", "Core Programming Concepts"]
    },
    {
        question: 'What does JSON stand for?',
        a: 'JavaScript Object Notation Format',
        b: 'Java Standard Object Notation',
        c: 'JavaScript Object Notation',
        d: 'JavaScript Serialized Notation',
        mmr: 60,
        tags: ["Web Fundamentals & Syntax"]
    },
    {
        question: 'Which HTTP method is used to retrieve data from a server?',
        a: 'The FETCH method retrieves data',
        b: 'The POST method retrieves',
        c: 'GET',
        d: 'READ',
        mmr: 55,
        tags: ["Web Fundamentals & Syntax"]
    },
    {
        question: 'What is the purpose of the <head> tag in HTML?',
        a: 'To display the main page header',
        b: 'To create navigation menus',
        c: 'To contain metadata and links to resources',
        d: 'To store page configuration',
        mmr: 50,
        tags: ["Web Fundamentals & Syntax"]
    },
    {
        question: 'Which of these is NOT a primitive data type in JavaScript?',
        a: 'The string type is not primitive',
        b: 'The number type',
        c: 'array',
        d: 'function',
        mmr: 60,
        tags: ["Web Fundamentals & Syntax", "Core Programming Concepts"]
    },
    {
        question: 'What is the correct syntax for a CSS class selector?',
        a: 'Using dot before the class name',
        b: 'Using # for classes',
        c: '.classname',
        d: 'class.classname',
        mmr: 45,
        tags: ["Web Fundamentals & Syntax", "Styling & Layout"]
    },
    {
        question: 'Which command is used to initialize a new Git repository?',
        a: 'The initialize repository command',
        b: 'git start command',
        c: 'git init',
        d: 'git create',
        mmr: 65,
        tags: ["Developer Tools & Workflow"]
    },
    {
        question: 'What does DOM stand for?',
        a: 'Document Object Model Structure',
        b: 'Data Object Management',
        c: 'Document Object Model',
        d: 'Document Oriented Model',
        mmr: 55,
        tags: ["DOM & Browser APIs"]
    },
    {
        question: 'Which symbol is used to access object properties in JavaScript?',
        a: 'The arrow notation operator',
        b: 'The -> pointer symbol',
        c: '.',
        d: '[]',
        mmr: 40,
        tags: ["Web Fundamentals & Syntax", "Core Programming Concepts"]
    },
    {
        question: 'What is the purpose of the "npm" command?',
        a: 'Network Protocol Management tool',
        b: 'New Project Module creator',
        c: 'Node Package Manager',
        d: 'Node Project Manager',
        mmr: 70,
        tags: ["Developer Tools & Workflow"]
    },
    {
        question: 'Which HTML tag is used to include JavaScript in a webpage?',
        a: 'The JavaScript include tag',
        b: 'The <javascript> tag',
        c: '<script>',
        d: '<code>',
        mmr: 45,
        tags: ["Web Fundamentals & Syntax"]
    },
    {
        question: 'What is the correct way to write a JavaScript function?',
        a: 'Using the function declaration keyword',
        b: 'Using def keyword',
        c: 'function myFunction() {}',
        d: 'func myFunction() {}',
        mmr: 50,
        tags: ["Web Fundamentals & Syntax", "Core Programming Concepts"]
    },
    {
        question: 'Which CSS property is used to change text color?',
        a: 'The text color property',
        b: 'The text-color property',
        c: 'color',
        d: 'text',
        mmr: 40,
        tags: ["Web Fundamentals & Syntax", "Styling & Layout"]
    },
    {
        question: 'What does IDE stand for?',
        a: 'Integrated Development Environment Tool',
        b: 'Internet Development Environment',
        c: 'Integrated Development Environment',
        d: 'Interactive Development Environment',
        mmr: 55,
        tags: ["Developer Tools & Workflow"]
    },
    {
        question: 'Which of these is a valid way to create an array in JavaScript?',
        a: 'Using array literal notation brackets',
        b: 'Using array() function call',
        c: 'let arr = [1, 2, 3];',
        d: 'let arr = Array(1, 2, 3);',
        mmr: 50,
        tags: ["Web Fundamentals & Syntax", "Core Programming Concepts"]
    },
    {
        question: 'What is the purpose of the alt attribute in an <img> tag?',
        a: 'To set the image file path',
        b: 'To define image dimensions',
        c: 'To provide alternative text for screen readers',
        d: 'To describe image for accessibility',
        mmr: 60,
        tags: ["Web Fundamentals & Syntax"]
    },
    {
        question: 'Which operator is used for equality comparison in JavaScript?',
        a: 'The triple equals operator',
        b: 'The double equals operator',
        c: '===',
        d: '==',
        mmr: 55,
        tags: ["Web Fundamentals & Syntax", "Core Programming Concepts"]
    },
    {
        question: 'What is the correct way to link an external CSS file in HTML?',
        a: 'Using link tag with stylesheet',
        b: 'Using <css> tag',
        c: '<link rel="stylesheet" href="styles.css">',
        d: '<style src="styles.css">',
        mmr: 50,
        tags: ["Web Fundamentals & Syntax", "Styling & Layout"]
    },
    {
        question: 'Which command is used to add files to the Git staging area?',
        a: 'The staging area add command',
        b: 'git stage files command',
        c: 'git add',
        d: 'git commit',
        mmr: 65,
        tags: ["Developer Tools & Workflow"]
    },
    {
        question: 'What does the "console.log()" function do in JavaScript?',
        a: 'Creates a new log file',
        b: 'Writes to system log files',
        c: 'Outputs information to the console',
        d: 'Prints to terminal',
        mmr: 45,
        tags: ["Web Fundamentals & Syntax", "Developer Tools & Workflow"]
    },
    {
        question: 'Which HTML element is used to define an unordered list?',
        a: 'The unordered list element',
        b: 'The <ol> ordered list',
        c: '<ul>',
        d: '<list>',
        mmr: 45,
        tags: ["Web Fundamentals & Syntax"]
    },
    {
        question: 'What is the purpose of the "return" statement in a function?',
        a: 'To exit the entire program',
        b: 'To skip to next function',
        c: 'To send a value back from the function',
        d: 'To output function result',
        mmr: 60,
        tags: ["Core Programming Concepts"]
    },
    {
        question: 'Which CSS property controls the spacing between elements?',
        a: 'The element spacing property',
        b: 'The padding property',
        c: 'margin',
        d: 'spacing',
        mmr: 50,
        tags: ["Styling & Layout"]
    },
    {
        question: 'What is localhost commonly represented as?',
        a: 'The local IP address number',
        b: 'The 192.168.1.1 address',
        c: '127.0.0.1',
        d: '0.0.0.0',
        mmr: 55,
        tags: ["Web Fundamentals & Syntax", "Developer Tools & Workflow"]
    },
    {
        question: 'Which keyword is used to declare a constant in JavaScript?',
        a: 'The constant declaration keyword',
        b: 'The let variable keyword',
        c: 'const',
        d: 'final',
        mmr: 50,
        tags: ["Web Fundamentals & Syntax", "Core Programming Concepts"]
    },
    {
        question: 'What is the correct syntax for an if statement in JavaScript?',
        a: 'Using if with parentheses and braces',
        b: 'if x equals 5 then',
        c: 'if (x == 5) {}',
        d: 'if (x === 5) then {}',
        mmr: 50,
        tags: ["Web Fundamentals & Syntax", "Core Programming Concepts"]
    },
    {
        question: 'Which HTML tag is used for the largest heading?',
        a: 'The h1 heading element',
        b: 'The <h6> smallest heading',
        c: '<h1>',
        d: '<head>',
        mmr: 40,
        tags: ["Web Fundamentals & Syntax"]
    },
    {
        question: 'What does CSS Box Model consist of?',
        a: 'header, body, footer sections',
        b: 'div, span, section elements',
        c: 'content, padding, border, margin',
        d: 'width, height, padding, margin',
        mmr: 70,
        tags: ["Styling & Layout"]
    },
    {
        question: 'Which method is used to add an element to the end of an array in JavaScript?',
        a: 'The add element method',
        b: 'The append() array method',
        c: 'push()',
        d: 'append()',
        mmr: 55,
        tags: ["Web Fundamentals & Syntax", "Core Programming Concepts"]
    },
    {
        question: 'What is the purpose of the <title> tag in HTML?',
        a: 'To create a page heading element',
        b: 'To add navigation title',
        c: 'To set the browser tab/window title',
        d: 'To define page heading',
        mmr: 50,
        tags: ["Web Fundamentals & Syntax"]
    },
    {
        question: 'Which of these is a valid CSS unit?',
        a: 'The pixel measurement unit',
        b: 'The centimeter unit',
        c: 'px',
        d: 'em',
        mmr: 45,
        tags: ["Web Fundamentals & Syntax", "Styling & Layout"]
    },
    {
        question: 'What does the "break" statement do in a loop?',
        a: 'Pauses the loop temporarily',
        b: 'Skips current iteration only',
        c: 'Exits the loop entirely',
        d: 'Stops loop execution',
        mmr: 60,
        tags: ["Core Programming Concepts"]
    },
    {
        question: 'Which HTTP status code indicates success?',
        a: '200 indicates successful HTTP request',
        b: '404',
        c: '200',
        d: '201',
        mmr: 65,
        tags: ["Web Fundamentals & Syntax"]
    },
    {
        question: 'What is the purpose of the "this" keyword in JavaScript?',
        a: 'To refer to the current object context',
        b: 'To declare variable',
        c: 'To refer to the current object',
        d: 'To reference parent scope',
        mmr: 70,
        tags: ["Web Fundamentals & Syntax", "Core Programming Concepts"]
    },
    {
        question: 'Which CSS property is used to make text bold?',
        a: 'font-weight: bold property setting',
        b: 'text-weight',
        c: 'font-weight: bold',
        d: 'font-style: bold',
        mmr: 45,
        tags: ["Styling & Layout"]
    },
    {
        question: 'What is a repository in Git?',
        a: 'A storage location for project files and version history',
        b: 'A backup system',
        c: 'A storage location for project files and history',
        d: 'A code storage system',
        mmr: 60,
        tags: ["Developer Tools & Workflow"]
    },
    {
        question: 'Which of these is used to iterate over an array in JavaScript?',
        a: 'for loop structure to iterate',
        b: 'foreach',
        c: 'for',
        d: 'while',
        mmr: 55,
        tags: ["Core Programming Concepts"]
    },
    {
        question: 'What is the correct way to write a comment in CSS?',
        a: '/* comment */ is the CSS comment syntax',
        b: '// comment',
        c: '/* comment */',
        d: '# comment',
        mmr: 40,
        tags: ["Web Fundamentals & Syntax", "Styling & Layout"]
    },
    {
        question: 'Which HTML attribute specifies a unique identifier for an element?',
        a: 'id attribute for unique identifiers',
        b: 'class',
        c: 'id',
        d: 'key',
        mmr: 50,
        tags: ["Web Fundamentals & Syntax"]
    },
    {
        question: 'What does CRUD stand for in database operations?',
        a: 'Create, Read, Update, Delete operations',
        b: 'Create, Remove, Display',
        c: 'Create, Read, Update, Delete',
        d: 'Create, Retrieve, Update, Delete',
        mmr: 70,
        tags: ["Web Fundamentals & Syntax"]
    },
    {
        question: 'Which method converts a string to lowercase in JavaScript?',
        a: 'toLowerCase() method converts strings',
        b: 'toLower()',
        c: 'toLowerCase()',
        d: 'toSmallCase()',
        mmr: 50,
        tags: ["Web Fundamentals & Syntax", "Core Programming Concepts"]
    },
    {
        question: 'What is the purpose of the DOCTYPE declaration in HTML?',
        a: 'To specify which version of HTML is being used by browser',
        b: 'To define structure',
        c: 'To specify which version of HTML is being used',
        d: 'To declare document type',
        mmr: 60,
        tags: ["Web Fundamentals & Syntax"]
    },
    {
        question: 'Which CSS property controls text alignment?',
        a: 'text-align property for alignment',
        b: 'align',
        c: 'text-align',
        d: 'alignment',
        mmr: 40,
        tags: ["Styling & Layout"]
    },
    {
        question: 'What is the default port for HTTP?',
        a: '80 is the default HTTP port',
        b: '443',
        c: '80',
        d: '8080',
        mmr: 65,
        tags: ["Web Fundamentals & Syntax"]
    },
    {
        question: 'Which operator is used for string concatenation in JavaScript?',
        a: '+ operator for string concatenation',
        b: '&',
        c: '+',
        d: '.',
        mmr: 45,
        tags: ["Web Fundamentals & Syntax", "Core Programming Concepts"]
    },
    {
        question: 'What is the purpose of the <div> tag in HTML?',
        a: 'To define a division or section for content',
        b: 'To create container',
        c: 'To define a division or section',
        d: 'To create page blocks',
        mmr: 50,
        tags: ["Web Fundamentals & Syntax", "Styling & Layout"]
    },
    {
        question: 'Which Git command is used to save changes to the repository?',
        a: 'git commit saves changes locally',
        b: 'git save',
        c: 'git commit',
        d: 'git push',
        mmr: 65,
        tags: ["Developer Tools & Workflow"]
    },
    {
        question: 'What does the "debugger" statement do in JavaScript?',
        a: 'Pauses code execution for debugging purposes',
        b: 'Logs errors',
        c: 'Pauses code execution for debugging',
        d: 'Creates breakpoint',
        mmr: 70,
        tags: ["Developer Tools & Workflow"]
    },
    {
        question: 'Which HTML tag is used to create a line break?',
        a: '<br> tag for line breaks',
        b: '<lb>',
        c: '<br>',
        d: '<newline>',
        mmr: 40,
        tags: ["Web Fundamentals & Syntax"]
    },
    {
        question: 'What is the correct syntax for a CSS ID selector?',
        a: '#idname selector for ID elements',
        b: '.idname',
        c: '#idname',
        d: '@idname',
        mmr: 45,
        tags: ["Web Fundamentals & Syntax", "Styling & Layout"]
    },
    {
        question: 'Which method is used to remove the last element from an array in JavaScript?',
        a: 'pop() method removes last element',
        b: 'remove()',
        c: 'pop()',
        d: 'shift()',
        mmr: 55,
        tags: ["Web Fundamentals & Syntax", "Core Programming Concepts"]
    },
    {
        question: 'What is the purpose of semantic HTML?',
        a: 'To give meaning to the structure of web content for accessibility',
        b: 'To improve SEO',
        c: 'To give meaning to the structure of web content',
        d: 'To describe content purpose',
        mmr: 65,
        tags: ["Web Fundamentals & Syntax"]
    },
    {
        question: 'Which CSS property is used to change background color?',
        a: 'background-color property for backgrounds',
        b: 'bg-color',
        c: 'background-color',
        d: 'bgcolor',
        mmr: 40,
        tags: ["Styling & Layout"]
    },
    {
        question: 'What does NaN stand for in JavaScript?',
        a: 'Not a Number value in JavaScript',
        b: 'New Array',
        c: 'Not a Number',
        d: 'No Available Number',
        mmr: 60,
        tags: ["Web Fundamentals & Syntax", "Core Programming Concepts"]
    },
    {
        question: 'Which HTML attribute is used to define inline styles?',
        a: 'style attribute for inline styles',
        b: 'css',
        c: 'style',
        d: 'class',
        mmr: 50,
        tags: ["Web Fundamentals & Syntax", "Styling & Layout"]
    },
    {
        question: 'What is the purpose of a "for" loop?',
        a: 'To repeat code a specific number of times iteratively',
        b: 'To make decisions',
        c: 'To repeat code a specific number of times',
        d: 'To iterate through arrays',
        mmr: 55,
        tags: ["Core Programming Concepts"]
    },
    {
        question: 'Which method converts a string to an integer in JavaScript?',
        a: 'parseInt() method for integer conversion',
        b: 'toInt()',
        c: 'parseInt()',
        d: 'Number()',
        mmr: 55,
        tags: ["Web Fundamentals & Syntax", "Core Programming Concepts"]
    },
    {
        question: 'What is the correct way to create a JavaScript object?',
        a: 'let obj = {name: "John"} object literal',
        b: 'let obj = (name)',
        c: 'let obj = {name: "John"}',
        d: 'let obj = [name: "John"]',
        mmr: 55,
        tags: ["Web Fundamentals & Syntax", "Core Programming Concepts"]
    },
    {
        question: 'Which CSS property is used to add space inside an element?',
        a: 'padding property adds internal space',
        b: 'margin',
        c: 'padding',
        d: 'border',
        mmr: 50,
        tags: ["Styling & Layout"]
    },
    {
        question: 'What is the purpose of the <form> tag in HTML?',
        a: 'To collect user input data from forms',
        b: 'To format text',
        c: 'To collect user input',
        d: 'To submit data',
        mmr: 55,
        tags: ["Web Fundamentals & Syntax", "DOM & Browser APIs"]
    },
    {
        question: 'Which logical operator represents "AND" in JavaScript?',
        a: '&& logical AND operator symbol',
        b: '&',
        c: '&&',
        d: 'AND',
        mmr: 50,
        tags: ["Web Fundamentals & Syntax", "Core Programming Concepts"]
    },
    {
        question: 'What does URL stand for?',
        a: 'Uniform Resource Locator for web addresses',
        b: 'Unified Locator',
        c: 'Uniform Resource Locator',
        d: 'Universal Resource Locator',
        mmr: 50,
        tags: ["Web Fundamentals & Syntax"]
    },
    {
        question: 'Which HTML tag is used to create a table row?',
        a: '<tr> table row tag element',
        b: '<row>',
        c: '<tr>',
        d: '<td>',
        mmr: 50,
        tags: ["Web Fundamentals & Syntax"]
    },
    {
        question: 'What is the purpose of the "else" statement?',
        a: 'To specify code to run if condition is false fallback',
        b: 'To end loop',
        c: 'To specify code to run if condition is false',
        d: 'To handle alternative cases',
        mmr: 50,
        tags: ["Core Programming Concepts"]
    },
    {
        question: 'Which CSS property controls the size of text?',
        a: 'font-size property for text sizing',
        b: 'text-size',
        c: 'font-size',
        d: 'size',
        mmr: 40,
        tags: ["Styling & Layout"]
    },
    {
        question: 'What is a variable in programming?',
        a: 'A container for storing data values dynamically',
        b: 'A function',
        c: 'A container for storing data values',
        d: 'A data placeholder',
        mmr: 45,
        tags: ["Core Programming Concepts"]
    },
    {
        question: 'Which method is used to find the length of a string in JavaScript?',
        a: 'length property returns string length',
        b: 'size()',
        c: 'length',
        d: 'count',
        mmr: 50,
        tags: ["Web Fundamentals & Syntax", "Core Programming Concepts"]
    },
    {
        question: 'What is the purpose of the <input> tag in HTML?',
        a: 'To create an input field for user data collection',
        b: 'To display output',
        c: 'To create an input field for user data',
        d: 'To define form fields',
        mmr: 55,
        tags: ["Web Fundamentals & Syntax", "DOM & Browser APIs"]
    },
    {
        question: 'Which CSS property is used to make text italic?',
        a: 'font-style: italic property setting',
        b: 'text-style',
        c: 'font-style: italic',
        d: 'text-italic: true',
        mmr: 45,
        tags: ["Styling & Layout"]
    },
    {
        question: 'What does the "continue" statement do in a loop?',
        a: 'Skips to the next iteration immediately',
        b: 'Exits loop',
        c: 'Skips to the next iteration',
        d: 'Restarts the loop',
        mmr: 60,
        tags: ["Core Programming Concepts"]
    },
    {
        question: 'Which Git command shows the current status of the repository?',
        a: 'git status shows current repository state',
        b: 'git state',
        c: 'git status',
        d: 'git info',
        mmr: 60,
        tags: ["Developer Tools & Workflow"]
    },
    {
        question: 'What is the correct way to declare a function parameter in JavaScript?',
        a: 'function myFunc(param) {} declaration syntax',
        b: 'function myFunc[param]',
        c: 'function myFunc(param) {}',
        d: 'function myFunc{param}',
        mmr: 50,
        tags: ["Web Fundamentals & Syntax", "Core Programming Concepts"]
    },
    {
        question: 'Which HTML tag is used to embed an image?',
        a: '<img> tag for embedding images',
        b: '<image>',
        c: '<img>',
        d: '<pic>',
        mmr: 45,
        tags: ["Web Fundamentals & Syntax"]
    },
    {
        question: 'What does the "typeof" operator do in JavaScript?',
        a: 'Returns the data type of a variable or value',
        b: 'Checks type',
        c: 'Returns the data type of a variable',
        d: 'Checks variable type',
        mmr: 55,
        tags: ["Web Fundamentals & Syntax", "Core Programming Concepts"]
    },
    {
        question: 'Which CSS property controls the visibility of an element?',
        a: 'display property controls element visibility',
        b: 'show',
        c: 'display',
        d: 'visibility',
        mmr: 50,
        tags: ["Styling & Layout"]
    },
    {
        question: 'What is the purpose of the "try-catch" block?',
        a: 'To handle errors and exceptions gracefully',
        b: 'To test code',
        c: 'To handle errors',
        d: 'To trap exceptions',
        mmr: 70,
        tags: ["Core Programming Concepts"]
    },
    {
        question: 'Which method adds an element to the beginning of an array?',
        a: 'unshift() method adds to beginning',
        b: 'prepend()',
        c: 'unshift()',
        d: 'push()',
        mmr: 60,
        tags: ["Web Fundamentals & Syntax", "Core Programming Concepts"]
    },
    {
        question: 'What is the default HTTP method for form submission?',
        a: 'GET is the default HTTP form method',
        b: 'POST',
        c: 'GET',
        d: 'SUBMIT',
        mmr: 60,
        tags: ["Web Fundamentals & Syntax", "DOM & Browser APIs"]
    },
    {
        question: 'Which HTML tag defines a paragraph?',
        a: '<p> paragraph tag element',
        b: '<para>',
        c: '<p>',
        d: '<text>',
        mmr: 40,
        tags: ["Web Fundamentals & Syntax"]
    },
    {
        question: 'What is the purpose of CSS flexbox?',
        a: 'To create flexible responsive layout designs',
        b: 'To add animations',
        c: 'To create flexible layouts',
        d: 'To arrange items flexibly',
        mmr: 70,
        tags: ["Styling & Layout"]
    },
    {
        question: 'Which operator is used for "not equal" in JavaScript?',
        a: '!== strict inequality operator symbol',
        b: '!=',
        c: '!==',
        d: '<>',
        mmr: 50,
        tags: ["Web Fundamentals & Syntax", "Core Programming Concepts"]
    },
    {
        question: 'What does the "hover" pseudo-class do in CSS?',
        a: 'Styles elements when mouse is over them actively',
        b: 'Styles clicked',
        c: 'Styles elements when mouse is over them',
        d: 'Styles on mouse interaction',
        mmr: 55,
        tags: ["Styling & Layout", "DOM & Browser APIs"]
    },
    {
        question: 'Which method joins all elements of an array into a string?',
        a: 'join() method combines array elements',
        b: 'concat()',
        c: 'join()',
        d: 'combine()',
        mmr: 55,
        tags: ["Web Fundamentals & Syntax", "Core Programming Concepts"]
    },
    {
        question: 'What is the purpose of the <button> tag in HTML?',
        a: 'To create a clickable button element interactively',
        b: 'To add link',
        c: 'To create a clickable button',
        d: 'To add interactive control',
        mmr: 45,
        tags: ["Web Fundamentals & Syntax", "DOM & Browser APIs"]
    },
    {
        question: 'Which CSS property adds a border around an element?',
        a: 'border property for element borders',
        b: 'outline',
        c: 'border',
        d: 'frame',
        mmr: 40,
        tags: ["Styling & Layout"]
    },
    {
        question: 'What is an array index?',
        a: 'The position of an element in the array structure',
        b: 'The array size',
        c: 'The position of an element in the array',
        d: 'The element number',
        mmr: 50,
        tags: ["Core Programming Concepts"]
    },
    {
        question: 'Which HTML attribute specifies an alternative text for an image?',
        a: 'alt attribute for image accessibility',
        b: 'title',
        c: 'alt',
        d: 'text',
        mmr: 55,
        tags: ["Web Fundamentals & Syntax"]
    },
    {
        question: 'What does the "new" keyword do in JavaScript?',
        a: 'Creates a new object instance from constructor',
        b: 'Creates instance',
        c: 'Creates a new object instance',
        d: 'Allocates new object',
        mmr: 65,
        tags: ["Web Fundamentals & Syntax", "Core Programming Concepts"]
    },
    {
        question: 'Which CSS property controls the order of stacked elements?',
        a: 'z-index property for stacking order',
        b: 'layer',
        c: 'z-index',
        d: 'stack-order',
        mmr: 60,
        tags: ["Styling & Layout"]
    },
    {
        question: 'What is the purpose of a callback function?',
        a: 'To be executed after another function completes execution',
        b: 'To handle async',
        c: 'To be executed after another function completes',
        d: 'To handle function results',
        mmr: 75,
        tags: ["Core Programming Concepts"]
    },
    {
        question: 'Which method converts an array to a string in JavaScript?',
        a: 'toString() method converts to string',
        b: 'stringify()',
        c: 'toString()',
        d: 'toText()',
        mmr: 55,
        tags: ["Web Fundamentals & Syntax", "Core Programming Concepts"]
    },
    {
        question: 'What is the purpose of the <label> tag in HTML forms?',
        a: 'To define a label for an input element accessibility',
        b: 'To add caption',
        c: 'To define a label for an input element',
        d: 'To describe form fields',
        mmr: 55,
        tags: ["Web Fundamentals & Syntax", "DOM & Browser APIs"]
    },
    {
        question: 'Which CSS property makes elements round?',
        a: 'border-radius property for rounded corners',
        b: 'round',
        c: 'border-radius',
        d: 'corner-radius',
        mmr: 50,
        tags: ["Styling & Layout"]
    },
    {
        question: 'What does the "splice()" method do to an array?',
        a: 'Adds or removes elements from array dynamically',
        b: 'Sorts array',
        c: 'Adds or removes elements',
        d: 'Modifies array contents',
        mmr: 65,
        tags: ["Web Fundamentals & Syntax", "Core Programming Concepts"]
    },
    {
        question: 'Which HTTP status code indicates "Not Found"?',
        a: '404 indicates resource not found error',
        b: '200',
        c: '404',
        d: '400',
        mmr: 60,
        tags: ["Web Fundamentals & Syntax"]
    },
    {
        question: 'What is the purpose of the <span> tag in HTML?',
        a: 'To inline-style a part of text content',
        b: 'To create section',
        c: 'To inline-style a part of text',
        d: 'To group inline elements',
        mmr: 55,
        tags: ["Web Fundamentals & Syntax", "Styling & Layout"]
    },
    {
        question: 'Which operator increments a value by 1 in JavaScript?',
        a: '++ increment operator by one',
        b: '+=1',
        c: '++',
        d: 'incr',
        mmr: 45,
        tags: ["Web Fundamentals & Syntax", "Core Programming Concepts"]
    },
    {
        question: 'What is the purpose of the "src" attribute in HTML?',
        a: 'To specify the source file path location',
        b: 'To set source',
        c: 'To specify the source file path',
        d: 'To define resource location',
        mmr: 50,
        tags: ["Web Fundamentals & Syntax"]
    },
    {
        question: 'Which CSS property controls the space between lines of text?',
        a: 'line-height property for line spacing',
        b: 'text-spacing',
        c: 'line-height',
        d: 'line-space',
        mmr: 55,
        tags: ["Styling & Layout"]
    },
    {
        question: 'What does the "filter()" method do to an array?',
        a: 'Creates a new array with elements that pass a test',
        b: 'Sorts array',
        c: 'Creates a new array with elements that pass a test',
        d: 'Selects matching elements',
        mmr: 70,
        tags: ["Web Fundamentals & Syntax", "Core Programming Concepts"]
    },
    {
        question: 'Which HTML tag creates a dropdown list?',
        a: '<select> tag creates dropdown menu',
        b: '<dropdown>',
        c: '<select>',
        d: '<option>',
        mmr: 55,
        tags: ["Web Fundamentals & Syntax", "DOM & Browser APIs"]
    },
    {
        question: 'What is the purpose of the "map()" method in JavaScript?',
        a: 'To create a new array by transforming each element',
        b: 'To filter array',
        c: 'To create a new array by transforming each element',
        d: 'To iterate and transform',
        mmr: 70,
        tags: ["Web Fundamentals & Syntax", "Core Programming Concepts"]
    },
    {
        question: 'Which CSS property changes the cursor appearance?',
        a: 'cursor property controls cursor appearance',
        b: 'pointer',
        c: 'cursor',
        d: 'mouse',
        mmr: 50,
        tags: ["Styling & Layout", "DOM & Browser APIs"]
    },
    {
        question: 'What is the purpose of responsive web design?',
        a: 'To make websites work on different screen sizes effectively',
        b: 'To load faster',
        c: 'To make websites work on different screen sizes',
        d: 'To optimize for mobile',
        mmr: 70,
        tags: ["Styling & Layout"]
    },
    {
        question: 'Which method removes whitespace from both ends of a string?',
        a: 'trim() method removes whitespace characters',
        b: 'strip()',
        c: 'trim()',
        d: 'clean()',
        mmr: 60,
        tags: ["Web Fundamentals & Syntax", "Core Programming Concepts"]
    },
    {
        question: 'What does the "checked" attribute do in HTML?',
        a: 'Pre-selects a checkbox or radio button element',
        b: 'Validates input',
        c: 'Pre-selects a checkbox or radio button',
        d: 'Sets default selection',
        mmr: 55,
        tags: ["Web Fundamentals & Syntax", "DOM & Browser APIs"]
    },
    {
        question: 'Which CSS property controls text decoration like underline?',
        a: 'text-decoration property for text styling',
        b: 'text-style',
        c: 'text-decoration',
        d: 'decoration',
        mmr: 50,
        tags: ["Styling & Layout"]
    },
    {
        question: 'What is the purpose of the "reduce()" method in JavaScript?',
        a: 'To reduce an array to a single accumulated value',
        b: 'To decrease size',
        c: 'To reduce an array to a single value',
        d: 'To combine array elements',
        mmr: 75,
        tags: ["Web Fundamentals & Syntax", "Core Programming Concepts"]
    },
    {
        question: 'Which HTML tag creates a numbered list?',
        a: '<ol> ordered list tag element',
        b: '<nl>',
        c: '<ol>',
        d: '<ul>',
        mmr: 45,
        tags: ["Web Fundamentals & Syntax"]
    },
    {
        question: 'What does the "async" keyword do in JavaScript?',
        a: 'Declares an asynchronous function that returns promise',
        b: 'Creates async code',
        c: 'Declares an asynchronous function',
        d: 'Creates promise function',
        mmr: 80,
        tags: ["Web Fundamentals & Syntax", "Core Programming Concepts"]
    },
    {
        question: 'Which CSS property controls element width?',
        a: 'width property for element dimensions',
        b: 'size',
        c: 'width',
        d: 'w',
        mmr: 40,
        tags: ["Styling & Layout"]
    },
    {
        question: 'What is the purpose of the "find()" method in JavaScript?',
        a: 'To return the first element that matches a condition',
        b: 'To count elements',
        c: 'To return the first element that matches a condition',
        d: 'To search for values',
        mmr: 65,
        tags: ["Web Fundamentals & Syntax", "Core Programming Concepts"]
    },
    {
        question: 'Which HTML attribute makes an input field required?',
        a: 'required attribute for mandatory fields',
        b: 'mandatory',
        c: 'required',
        d: 'mustfill',
        mmr: 55,
        tags: ["Web Fundamentals & Syntax", "DOM & Browser APIs"]
    },
    {
        question: 'What does CSS Grid allow you to do?',
        a: 'Create two-dimensional layout systems effectively',
        b: 'Create animations',
        c: 'Create two-dimensional layouts',
        d: 'Create grid structures',
        mmr: 75,
        tags: ["Styling & Layout"]
    },
    {
        question: 'Which method checks if an array includes a certain element?',
        a: 'includes() method checks for element presence',
        b: 'contains()',
        c: 'includes()',
        d: 'has()',
        mmr: 60,
        tags: ["Web Fundamentals & Syntax", "Core Programming Concepts"]
    },
    {
        question: 'What is the purpose of the <nav> tag in HTML5?',
        a: 'To define navigation links and menu structure',
        b: 'To add button',
        c: 'To define navigation links',
        d: 'To create menu',
        mmr: 60,
        tags: ["Web Fundamentals & Syntax"]
    },
    {
        question: 'Which CSS property controls the opacity of an element?',
        a: 'opacity property controls transparency level',
        b: 'transparent',
        c: 'opacity',
        d: 'alpha',
        mmr: 55,
        tags: ["Styling & Layout"]
    },
    {
        question: 'What does the "every()" method do to an array?',
        a: 'Tests if all elements pass a given condition',
        b: 'Counts elements',
        c: 'Tests if all elements pass a condition',
        d: 'Validates all elements',
        mmr: 70,
        tags: ["Web Fundamentals & Syntax", "Core Programming Concepts"]
    },
    {
        question: 'Which HTML tag defines the footer of a document?',
        a: '<footer> semantic footer tag element',
        b: '<bottom>',
        c: '<footer>',
        d: '<foot>',
        mmr: 55,
        tags: ["Web Fundamentals & Syntax"]
    },
    {
        question: 'What is the purpose of CSS transitions?',
        a: 'To animate changes to CSS properties smoothly',
        b: 'To change colors',
        c: 'To animate changes to CSS properties',
        d: 'To create smooth effects',
        mmr: 70,
        tags: ["Styling & Layout"]
    },
    {
        question: 'Which method reverses the order of elements in an array?',
        a: 'reverse() method reverses array order',
        b: 'backward()',
        c: 'reverse()',
        d: 'flip()',
        mmr: 55,
        tags: ["Web Fundamentals & Syntax", "Core Programming Concepts"]
    },
    {
        question: 'What does the "placeholder" attribute do in HTML?',
        a: 'Displays hint text in input field temporarily',
        b: 'Sets hint',
        c: 'Displays hint text in input field',
        d: 'Shows example text',
        mmr: 50,
        tags: ["Web Fundamentals & Syntax", "DOM & Browser APIs"]
    },
    {
        question: 'Which CSS property controls how items are aligned along the main axis in flexbox?',
        a: 'justify-content property for main axis alignment',
        b: 'align-items',
        c: 'justify-content',
        d: 'align-content',
        mmr: 70,
        tags: ["Styling & Layout"]
    },
    {
        question: 'What does the "some()" method do to an array?',
        a: 'Tests if at least one element passes a condition',
        b: 'Checks elements',
        c: 'Tests if at least one element passes a condition',
        d: 'Finds matching elements',
        mmr: 70,
        tags: ["Web Fundamentals & Syntax", "Core Programming Concepts"]
    },
    {
        question: 'Which HTML tag defines the main content of a document?',
        a: '<main> semantic main content tag',
        b: '<content>',
        c: '<main>',
        d: '<body>',
        mmr: 55,
        tags: ["Web Fundamentals & Syntax"]
    },
    {
        question: 'What is the purpose of CSS media queries?',
        a: 'To apply styles based on device characteristics conditionally',
        b: 'To play media',
        c: 'To apply styles based on device characteristics',
        d: 'To detect screen size',
        mmr: 75,
        tags: ["Styling & Layout"]
    },
    {
        question: 'Which method sorts the elements of an array?',
        a: 'sort() method arranges array elements',
        b: 'order()',
        c: 'sort()',
        d: 'arrange()',
        mmr: 60,
        tags: ["Web Fundamentals & Syntax", "Core Programming Concepts"]
    },
    {
        question: 'What does the "disabled" attribute do in HTML?',
        a: 'Disables an input element from interaction',
        b: 'Hides element',
        c: 'Disables an input element',
        d: 'Makes element inactive',
        mmr: 50,
        tags: ["Web Fundamentals & Syntax", "DOM & Browser APIs"]
    },
    {
        question: 'Which CSS property controls the alignment of flex items on the cross axis?',
        a: 'align-items property for cross axis alignment',
        b: 'justify-content',
        c: 'align-items',
        d: 'align-content',
        mmr: 70,
        tags: ["Styling & Layout"]
    },
    {
        question: 'What does the "slice()" method do to an array?',
        a: 'Returns a shallow copy of a portion of an array',
        b: 'Cuts array',
        c: 'Returns a shallow copy of a portion of an array',
        d: 'Extracts array section',
        mmr: 65,
        tags: ["Web Fundamentals & Syntax", "Core Programming Concepts"]
    },
    {
        question: 'Which HTML tag is used to define an article?',
        a: '<article> semantic article tag element',
        b: '<content>',
        c: '<article>',
        d: '<post>',
        mmr: 60,
        tags: ["Web Fundamentals & Syntax"]
    },
    {
        question: 'What is the purpose of the "transform" property in CSS?',
        a: 'To apply 2D or 3D transformations to elements',
        b: 'To change colors',
        c: 'To apply 2D or 3D transformations',
        d: 'To modify element shape',
        mmr: 70,
        tags: ["Styling & Layout"]
    },
    {
        question: 'Which method finds the index of an element in an array?',
        a: 'indexOf() method finds element position',
        b: 'findIndex()',
        c: 'indexOf()',
        d: 'getIndex()',
        mmr: 60,
        tags: ["Web Fundamentals & Syntax", "Core Programming Concepts"]
    },
    {
        question: 'What does the "readonly" attribute do in HTML?',
        a: 'Makes the input field read-only and non-editable',
        b: 'Hides input',
        c: 'Makes the input field read-only',
        d: 'Prevents editing',
        mmr: 55,
        tags: ["Web Fundamentals & Syntax", "DOM & Browser APIs"]
    },
    {
        question: 'Which CSS property controls the direction of flex items?',
        a: 'flex-direction property controls item direction',
        b: 'direction',
        c: 'flex-direction',
        d: 'flex-flow',
        mmr: 65,
        tags: ["Styling & Layout"]
    },
    {
        question: 'What does the "concat()" method do to arrays?',
        a: 'Merges two or more arrays into one array',
        b: 'Counts elements',
        c: 'Merges two or more arrays',
        d: 'Combines multiple arrays',
        mmr: 60,
        tags: ["Web Fundamentals & Syntax", "Core Programming Concepts"]
    },
    {
        question: 'Which HTML tag defines a section in a document?',
        a: '<section> semantic section tag element',
        b: '<div>',
        c: '<section>',
        d: '<segment>',
        mmr: 55,
        tags: ["Web Fundamentals & Syntax"]
    },
    {
        question: 'What is the purpose of the "box-shadow" property in CSS?',
        a: 'To add shadow effects to elements visually',
        b: 'To create borders',
        c: 'To add shadow effects to elements',
        d: 'To create drop shadows',
        mmr: 60,
        tags: ["Styling & Layout"]
    },
    {
        question: 'Which method checks if a variable is an array?',
        a: 'Array.isArray() method checks array type',
        b: 'typeof',
        c: 'Array.isArray()',
        d: 'isArray()',
        mmr: 65,
        tags: ["Web Fundamentals & Syntax", "Core Programming Concepts"]
    },
    {
        question: 'What does the "maxlength" attribute do in HTML?',
        a: 'Limits the number of characters in input',
        b: 'Sets max width',
        c: 'Limits the number of characters',
        d: 'Restricts character count',
        mmr: 55,
        tags: ["Web Fundamentals & Syntax", "DOM & Browser APIs"]
    },
    {
        question: 'Which CSS property controls whether flex items wrap?',
        a: 'flex-wrap property controls item wrapping',
        b: 'wrap',
        c: 'flex-wrap',
        d: 'wrap-items',
        mmr: 65,
        tags: ["Styling & Layout"]
    },
    {
        question: 'What does the "fill()" method do to an array?',
        a: 'Fills elements with a static value throughout',
        b: 'Adds elements',
        c: 'Fills elements with a static value',
        d: 'Populates with value',
        mmr: 65,
        tags: ["Web Fundamentals & Syntax", "Core Programming Concepts"]
    },
    {
        question: 'Which HTML tag defines an aside content?',
        a: '<aside> semantic aside tag element',
        b: '<side>',
        c: '<aside>',
        d: '<sidebar>',
        mmr: 60,
        tags: ["Web Fundamentals & Syntax"]
    },
    {
        question: 'What is the purpose of CSS animations?',
        a: 'To create keyframe-based animations smoothly',
        b: 'To load images',
        c: 'To create keyframe-based animations',
        d: 'To animate with steps',
        mmr: 75,
        tags: ["Styling & Layout"]
    },
    {
        question: 'Which method creates a new array with a specified length?',
        a: 'Array(length) creates new array with size',
        b: 'new Array[]',
        c: 'Array(length)',
        d: 'new Array(length)',
        mmr: 60,
        tags: ["Web Fundamentals & Syntax", "Core Programming Concepts"]
    },
    {
        question: 'What does the "autocomplete" attribute do in HTML?',
        a: 'Enables or disables autocomplete functionality',
        b: 'Auto-fills forms',
        c: 'Enables or disables autocomplete',
        d: 'Controls form completion',
        mmr: 60,
        tags: ["Web Fundamentals & Syntax", "DOM & Browser APIs"]
    },
    {
        question: 'Which CSS property sets the order of flex items?',
        a: 'order property controls flex item order',
        b: 'position',
        c: 'order',
        d: 'sequence',
        mmr: 65,
        tags: ["Styling & Layout"]
    },
    {
        question: 'What does the "flat()" method do to an array?',
        a: 'Flattens nested arrays to specified depth',
        b: 'Removes elements',
        c: 'Flattens nested arrays',
        d: 'Unnests array layers',
        mmr: 70,
        tags: ["Web Fundamentals & Syntax", "Core Programming Concepts"]
    },
    {
        question: 'Which HTML tag defines header content?',
        a: '<header> semantic header tag element',
        b: '<top>',
        c: '<header>',
        d: '<head>',
        mmr: 55,
        tags: ["Web Fundamentals & Syntax"]
    },
    {
        question: 'What is localStorage in web development?',
        a: 'A way to store data in the browser persistently',
        b: 'A local server',
        c: 'A way to store data in the browser',
        d: 'Client-side data storage',
        mmr: 70,
        tags: ["DOM & Browser APIs"]
    },
    {
        question: 'Which method repeats a string a specified number of times?',
        a: 'repeat() method duplicates strings',
        b: 'duplicate()',
        c: 'repeat()',
        d: 'replicate()',
        mmr: 60,
        tags: ["Web Fundamentals & Syntax", "Core Programming Concepts"]
    },
    {
        question: 'What does the "pattern" attribute do in HTML?',
        a: 'Specifies a regex for input validation rules',
        b: 'Adds styling',
        c: 'Specifies a regex for input validation',
        d: 'Validates with expression',
        mmr: 70,
        tags: ["Web Fundamentals & Syntax", "DOM & Browser APIs"]
    },
    {
        question: 'Which CSS property controls how items grow in flexbox?',
        a: 'flex-grow property controls item growth',
        b: 'flex-expand',
        c: 'flex-grow',
        d: 'grow',
        mmr: 70,
        tags: ["Styling & Layout"]
    },
    {
        question: 'What does the "from()" method do with arrays?',
        a: 'Creates an array from an array-like object or iterable',
        b: 'Imports arrays',
        c: 'Creates an array from an array-like object',
        d: 'Converts to array',
        mmr: 70,
        tags: ["Web Fundamentals & Syntax", "Core Programming Concepts"]
    }
];
exports.default = juniorDevQuestions;
