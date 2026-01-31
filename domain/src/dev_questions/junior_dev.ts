const juniorDevQuestions = [
    {
        question: 'What does HTML stand for?',
        a: 'Hyper Transfer Markup Language',
        b: 'High Text Markup Language',
        c: 'Hypertext Markup Language',
        d: 'Hypertext Markdown Language',
        mmr: 50,
        tags: ["fundamentals", "web-development", "basics"]
    },
    {
        question: 'What is the primary purpose of CSS?',
        a: 'To add interactivity to web pages',
        b: 'To manage database connections',
        c: 'To style and layout web pages',
        d: 'To style and format web pages',
        mmr: 50,
        tags: ["fundamentals", "css", "web-development"]
    },
    {
        question: 'Which symbol is used for single-line comments in JavaScript?',
        a: '/* */',
        b: '<!-- -->',
        c: '//',
        d: '\\\\',
        mmr: 40,
        tags: ["javascript", "syntax", "basics"]
    },
    {
        question: 'What does API stand for?',
        a: 'Advanced Programming Interface',
        b: 'Automated Programming Integration',
        c: 'Application Programming Interface',
        d: 'Application Program Interface',
        mmr: 60,
        tags: ["fundamentals", "architecture", "terminology"]
    },
    {
        question: 'What is Git primarily used for?',
        a: 'Code deployment',
        b: 'Project management',
        c: 'Version control',
        d: 'Version management',
        mmr: 70,
        tags: ["git", "tools", "version-control"]
    },
    {
        question: 'Which HTML tag is used to create a hyperlink?',
        a: '<link>',
        b: '<anchor>',
        c: '<a>',
        d: '<href>',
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
        d: 'Angular',
        mmr: 65,
        tags: ["javascript", "frameworks", "frontend"]
    },
    {
        question: 'What is the correct way to declare a variable in JavaScript (ES6+)?',
        a: 'var x = 5;',
        b: 'variable x = 5;',
        c: 'let x = 5;',
        d: 'const x = 5;',
        mmr: 50,
        tags: ["javascript", "variables", "syntax"]
    },
    {
        question: 'What does JSON stand for?',
        a: 'JavaScript Object Number',
        b: 'Java Source Object Notation',
        c: 'JavaScript Object Notation',
        d: 'JavaScript Object Network',
        mmr: 60,
        tags: ["json", "data-format", "terminology"]
    },
    {
        question: 'Which HTTP method is used to retrieve data from a server?',
        a: 'POST',
        b: 'FETCH',
        c: 'GET',
        d: 'RETRIEVE',
        mmr: 55,
        tags: ["http", "rest", "api"]
    },
    {
        question: 'What is the purpose of the <head> tag in HTML?',
        a: 'To display the main heading',
        b: 'To create the header navigation',
        c: 'To contain metadata and links to resources',
        d: 'To contain metadata about the document',
        mmr: 50,
        tags: ["html", "structure", "basics"]
    },
    {
        question: 'Which of these is NOT a primitive data type in JavaScript?',
        a: 'string',
        b: 'number',
        c: 'array',
        d: 'object',
        mmr: 60,
        tags: ["javascript", "data-types", "fundamentals"]
    },
    {
        question: 'What is the correct syntax for a CSS class selector?',
        a: '#classname',
        b: '&classname',
        c: '.classname',
        d: ':classname',
        mmr: 45,
        tags: ["css", "selectors", "syntax"]
    },
    {
        question: 'Which command is used to initialize a new Git repository?',
        a: 'git start',
        b: 'git begin',
        c: 'git init',
        d: 'git initialize',
        mmr: 65,
        tags: ["git", "commands", "version-control"]
    },
    {
        question: 'What does DOM stand for?',
        a: 'Data Object Model',
        b: 'Digital Object Management',
        c: 'Document Object Model',
        d: 'Document Object Manager',
        mmr: 55,
        tags: ["javascript", "dom", "terminology"]
    },
    {
        question: 'Which symbol is used to access object properties in JavaScript?',
        a: '->',
        b: '::',
        c: '.',
        d: ':',
        mmr: 40,
        tags: ["javascript", "objects", "syntax"]
    },
    {
        question: 'What is the purpose of the "npm" command?',
        a: 'Network Protocol Manager',
        b: 'New Project Manager',
        c: 'Node Package Manager',
        d: 'Node Package Module',
        mmr: 70,
        tags: ["nodejs", "npm", "tools"]
    },
    {
        question: 'Which HTML tag is used to include JavaScript in a webpage?',
        a: '<js>',
        b: '<javascript>',
        c: '<script>',
        d: '<source>',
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
        d: 'foreground-color',
        mmr: 40,
        tags: ["css", "styling", "basics"]
    },
    {
        question: 'What does IDE stand for?',
        a: 'Internet Development Environment',
        b: 'Interactive Design Environment',
        c: 'Integrated Development Environment',
        d: 'Integrated Development Editor',
        mmr: 55,
        tags: ["tools", "terminology", "fundamentals"]
    },
    {
        question: 'Which of these is a valid way to create an array in JavaScript?',
        a: 'let arr = array(1, 2, 3);',
        b: 'let arr = new Array{1, 2, 3};',
        c: 'let arr = [1, 2, 3];',
        d: 'let arr = new [1, 2, 3];',
        mmr: 50,
        tags: ["javascript", "arrays", "syntax"]
    },
    {
        question: 'What is the purpose of the alt attribute in an <img> tag?',
        a: 'To set the image dimensions',
        b: 'To specify the image source',
        c: 'To provide alternative text for screen readers',
        d: 'To provide alternate text for accessibility',
        mmr: 60,
        tags: ["html", "accessibility", "images"]
    },
    {
        question: 'Which operator is used for equality comparison in JavaScript?',
        a: '=',
        b: '==',
        c: '===',
        d: '!==',
        mmr: 55,
        tags: ["javascript", "operators", "comparison"]
    },
    {
        question: 'What is the correct way to link an external CSS file in HTML?',
        a: '<style src="styles.css">',
        b: '<css href="styles.css">',
        c: '<link rel="stylesheet" href="styles.css">',
        d: '<link type="stylesheet" href="styles.css">',
        mmr: 50,
        tags: ["html", "css", "linking"]
    },
    {
        question: 'Which command is used to add files to the Git staging area?',
        a: 'git stage',
        b: 'git track',
        c: 'git add',
        d: 'git include',
        mmr: 65,
        tags: ["git", "commands", "workflow"]
    },
    {
        question: 'What does the "console.log()" function do in JavaScript?',
        a: 'Creates a log file',
        b: 'Writes to system logs',
        c: 'Outputs information to the console',
        d: 'Outputs data to the console',
        mmr: 45,
        tags: ["javascript", "debugging", "console"]
    },
    {
        question: 'Which HTML element is used to define an unordered list?',
        a: '<list>',
        b: '<ol>',
        c: '<ul>',
        d: '<ulist>',
        mmr: 45,
        tags: ["html", "lists", "syntax"]
    },
    {
        question: 'What is the purpose of the "return" statement in a function?',
        a: 'To exit a loop',
        b: 'To end the program',
        c: 'To send a value back from the function',
        d: 'To return a value from the function',
        mmr: 60,
        tags: ["functions", "programming", "fundamentals"]
    },
    {
        question: 'Which CSS property controls the spacing between elements?',
        a: 'spacing',
        b: 'padding',
        c: 'margin',
        d: 'gap',
        mmr: 50,
        tags: ["css", "layout", "box-model"]
    },
    {
        question: 'What is localhost commonly represented as?',
        a: '192.168.1.1',
        b: '0.0.0.0',
        c: '127.0.0.1',
        d: '127.0.1.1',
        mmr: 55,
        tags: ["networking", "localhost", "fundamentals"]
    },
    {
        question: 'Which keyword is used to declare a constant in JavaScript?',
        a: 'constant',
        b: 'let',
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
        d: '<h0>',
        mmr: 40,
        tags: ["html", "headings", "basics"]
    },
    {
        question: 'What does CSS Box Model consist of?',
        a: 'header, body, footer',
        b: 'div, span, section',
        c: 'content, padding, border, margin',
        d: 'content, padding, margin, border',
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
        b: 'To add a page title',
        c: 'To set the browser tab/window title',
        d: 'To set the browser tab title',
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
        d: 'Terminates the loop',
        mmr: 60,
        tags: ["programming", "loops", "control-flow"]
    },
    {
        question: 'Which HTTP status code indicates success?',
        a: '404',
        b: '201',
        c: '200',
        d: '204',
        mmr: 65,
        tags: ["http", "status-codes", "api"]
    },
    {
        question: 'What is the purpose of the "this" keyword in JavaScript?',
        a: 'To declare a variable',
        b: 'To reference the parent object',
        c: 'To refer to the current object',
        d: 'To refer to the current context',
        mmr: 70,
        tags: ["javascript", "objects", "this-keyword"]
    },
    {
        question: 'Which CSS property is used to make text bold?',
        a: 'text-style: bold',
        b: 'text-weight: bold',
        c: 'font-weight: bold',
        d: 'font-bold: true',
        mmr: 45,
        tags: ["css", "typography", "styling"]
    },
    {
        question: 'What is a repository in Git?',
        a: 'A type of database',
        b: 'A backup system',
        c: 'A storage location for project files and history',
        d: 'A storage location for project files',
        mmr: 60,
        tags: ["git", "version-control", "fundamentals"]
    },
    {
        question: 'Which of these is used to iterate over an array in JavaScript?',
        a: 'foreach',
        b: 'iterate',
        c: 'for',
        d: 'each',
        mmr: 55,
        tags: ["javascript", "loops", "arrays"]
    },
    {
        question: 'What is the correct way to write a comment in CSS?',
        a: '// comment',
        b: '<!-- comment -->',
        c: '/* comment */',
        d: '/** comment */',
        mmr: 40,
        tags: ["css", "comments", "syntax"]
    },
    {
        question: 'Which HTML attribute specifies a unique identifier for an element?',
        a: 'class',
        b: 'name',
        c: 'id',
        d: 'identifier',
        mmr: 50,
        tags: ["html", "attributes", "basics"]
    },
    {
        question: 'What does CRUD stand for in database operations?',
        a: 'Connect, Read, Upload, Delete',
        b: 'Create, Remove, Update, Display',
        c: 'Create, Read, Update, Delete',
        d: 'Create, Retrieve, Update, Delete',
        mmr: 70,
        tags: ["database", "crud", "terminology"]
    },
    {
        question: 'Which method converts a string to lowercase in JavaScript?',
        a: 'lower()',
        b: 'toLower()',
        c: 'toLowerCase()',
        d: 'lowerCase()',
        mmr: 50,
        tags: ["javascript", "strings", "methods"]
    },
    {
        question: 'What is the purpose of the DOCTYPE declaration in HTML?',
        a: 'To import external documents',
        b: 'To define the document structure',
        c: 'To specify which version of HTML is being used',
        d: 'To specify the HTML version being used',
        mmr: 60,
        tags: ["html", "doctype", "standards"]
    },
    {
        question: 'Which CSS property controls text alignment?',
        a: 'align',
        b: 'text-position',
        c: 'text-align',
        d: 'align-text',
        mmr: 40,
        tags: ["css", "text", "alignment"]
    },
    {
        question: 'What is the default port for HTTP?',
        a: '443',
        b: '8080',
        c: '80',
        d: '8000',
        mmr: 65,
        tags: ["networking", "http", "ports"]
    },
    {
        question: 'Which operator is used for string concatenation in JavaScript?',
        a: '&',
        b: '++',
        c: '+',
        d: '+=',
        mmr: 45,
        tags: ["javascript", "strings", "operators"]
    },
    {
        question: 'What is the purpose of the <div> tag in HTML?',
        a: 'To create a container',
        b: 'To create a table division',
        c: 'To define a division or section',
        d: 'To define a container section',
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
        d: 'Stops code execution for debugging',
        mmr: 70,
        tags: ["javascript", "debugging", "tools"]
    },
    {
        question: 'Which HTML tag is used to create a line break?',
        a: '<break>',
        b: '<lb>',
        c: '<br>',
        d: '<line>',
        mmr: 40,
        tags: ["html", "formatting", "basics"]
    },
    {
        question: 'What is the correct syntax for a CSS ID selector?',
        a: '.idname',
        b: '&idname',
        c: '#idname',
        d: '$idname',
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
        b: 'To improve SEO',
        c: 'To give meaning to the structure of web content',
        d: 'To give meaning to web content structure',
        mmr: 65,
        tags: ["html", "semantics", "best-practices"]
    },
    {
        question: 'Which CSS property is used to change background color?',
        a: 'bg-color',
        b: 'color-background',
        c: 'background-color',
        d: 'bg',
        mmr: 40,
        tags: ["css", "background", "styling"]
    },
    {
        question: 'What does NaN stand for in JavaScript?',
        a: 'Null and Nothing',
        b: 'New Array Number',
        c: 'Not a Number',
        d: 'Not A Number',
        mmr: 60,
        tags: ["javascript", "data-types", "terminology"]
    },
    {
        question: 'Which HTML attribute is used to define inline styles?',
        a: 'css',
        b: 'class',
        c: 'style',
        d: 'inline',
        mmr: 50,
        tags: ["html", "css", "inline-styles"]
    },
    {
        question: 'What is the purpose of a "for" loop?',
        a: 'To make decisions',
        b: 'To iterate through collections',
        c: 'To repeat code a specific number of times',
        d: 'To execute code a specific number of times',
        mmr: 55,
        tags: ["programming", "loops", "control-flow"]
    },
    {
        question: 'Which method converts a string to an integer in JavaScript?',
        a: 'toInt()',
        b: 'number()',
        c: 'parseInt()',
        d: 'parseInteger()',
        mmr: 55,
        tags: ["javascript", "type-conversion", "methods"]
    },
    {
        question: 'What is the correct way to create a JavaScript object?',
        a: 'let obj = (name: "John")',
        b: 'let obj = [name: "John"]',
        c: 'let obj = {name: "John"}',
        d: 'let obj = {name = "John"}',
        mmr: 55,
        tags: ["javascript", "objects", "syntax"]
    },
    {
        question: 'Which CSS property is used to add space inside an element?',
        a: 'margin',
        b: 'spacing',
        c: 'padding',
        d: 'inner-spacing',
        mmr: 50,
        tags: ["css", "box-model", "spacing"]
    },
    {
        question: 'What is the purpose of the <form> tag in HTML?',
        a: 'To format text',
        b: 'To structure content',
        c: 'To collect user input',
        d: 'To gather user input',
        mmr: 55,
        tags: ["html", "forms", "user-input"]
    },
    {
        question: 'Which logical operator represents "AND" in JavaScript?',
        a: '&',
        b: 'and',
        c: '&&',
        d: '&&&',
        mmr: 50,
        tags: ["javascript", "operators", "logic"]
    },
    {
        question: 'What does URL stand for?',
        a: 'Universal Resource Link',
        b: 'Unified Resource Locator',
        c: 'Uniform Resource Locator',
        d: 'Universal Resource Locator',
        mmr: 50,
        tags: ["web", "terminology", "fundamentals"]
    },
    {
        question: 'Which HTML tag is used to create a table row?',
        a: '<row>',
        b: '<table-row>',
        c: '<tr>',
        d: '<trow>',
        mmr: 50,
        tags: ["html", "tables", "syntax"]
    },
    {
        question: 'What is the purpose of the "else" statement?',
        a: 'To end a loop',
        b: 'To handle alternative conditions',
        c: 'To specify code to run if condition is false',
        d: 'To run code if condition is false',
        mmr: 50,
        tags: ["programming", "conditionals", "control-flow"]
    },
    {
        question: 'Which CSS property controls the size of text?',
        a: 'text-size',
        b: 'text-height',
        c: 'font-size',
        d: 'text-scale',
        mmr: 40,
        tags: ["css", "typography", "sizing"]
    },
    {
        question: 'What is a variable in programming?',
        a: 'A type of loop',
        b: 'A function parameter',
        c: 'A container for storing data values',
        d: 'A storage container for data values',
        mmr: 45,
        tags: ["programming", "variables", "fundamentals"]
    },
    {
        question: 'Which method is used to find the length of a string in JavaScript?',
        a: 'size()',
        b: 'count()',
        c: 'length',
        d: 'size',
        mmr: 50,
        tags: ["javascript", "strings", "properties"]
    },
    {
        question: 'What is the purpose of the <input> tag in HTML?',
        a: 'To display output',
        b: 'To define an input area',
        c: 'To create an input field for user data',
        d: 'To create a field for user data',
        mmr: 55,
        tags: ["html", "forms", "input"]
    },
    {
        question: 'Which CSS property is used to make text italic?',
        a: 'text-style: italic',
        b: 'text-transform: italic',
        c: 'font-style: italic',
        d: 'font-weight: italic',
        mmr: 45,
        tags: ["css", "typography", "styling"]
    },
    {
        question: 'What does the "continue" statement do in a loop?',
        a: 'Exits the loop',
        b: 'Pauses the loop',
        c: 'Skips to the next iteration',
        d: 'Moves to the next iteration',
        mmr: 60,
        tags: ["programming", "loops", "control-flow"]
    },
    {
        question: 'Which Git command shows the current status of the repository?',
        a: 'git state',
        b: 'git info',
        c: 'git status',
        d: 'git show',
        mmr: 60,
        tags: ["git", "commands", "status"]
    },
    {
        question: 'What is the correct way to declare a function parameter in JavaScript?',
        a: 'function myFunc(param: string) {}',
        b: 'function myFunc[param] {}',
        c: 'function myFunc(param) {}',
        d: 'function myFunc(param,) {}',
        mmr: 50,
        tags: ["javascript", "functions", "parameters"]
    },
    {
        question: 'Which HTML tag is used to embed an image?',
        a: '<image>',
        b: '<picture>',
        c: '<img>',
        d: '<imgsrc>',
        mmr: 45,
        tags: ["html", "images", "basics"]
    },
    {
        question: 'What does the "typeof" operator do in JavaScript?',
        a: 'Changes the type of a variable',
        b: 'Checks the type of a variable',
        c: 'Returns the data type of a variable',
        d: 'Gets the data type of a variable',
        mmr: 55,
        tags: ["javascript", "operators", "data-types"]
    },
    {
        question: 'Which CSS property controls the visibility of an element?',
        a: 'show',
        b: 'hidden',
        c: 'display',
        d: 'visibility',
        mmr: 50,
        tags: ["css", "visibility", "display"]
    },
    {
        question: 'What is the purpose of the "try-catch" block?',
        a: 'To create loops',
        b: 'To test code',
        c: 'To handle errors',
        d: 'To catch errors',
        mmr: 70,
        tags: ["programming", "error-handling", "exceptions"]
    },
    {
        question: 'Which method adds an element to the beginning of an array?',
        a: 'addFirst()',
        b: 'prepend()',
        c: 'unshift()',
        d: 'shift()',
        mmr: 60,
        tags: ["javascript", "arrays", "methods"]
    },
    {
        question: 'What is the default HTTP method for form submission?',
        a: 'PUT',
        b: 'POST',
        c: 'GET',
        d: 'REQUEST',
        mmr: 60,
        tags: ["http", "forms", "methods"]
    },
    {
        question: 'Which HTML tag defines a paragraph?',
        a: '<para>',
        b: '<text>',
        c: '<p>',
        d: '<pg>',
        mmr: 40,
        tags: ["html", "text", "basics"]
    },
    {
        question: 'What is the purpose of CSS flexbox?',
        a: 'To add animations',
        b: 'To create responsive layouts',
        c: 'To create flexible layouts',
        d: 'To build flexible layouts',
        mmr: 70,
        tags: ["css", "flexbox", "layout"]
    },
    {
        question: 'Which operator is used for "not equal" in JavaScript?',
        a: '<>',
        b: '!=',
        c: '!==',
        d: '=/=',
        mmr: 50,
        tags: ["javascript", "operators", "comparison"]
    },
    {
        question: 'What does the "hover" pseudo-class do in CSS?',
        a: 'Styles clicked elements',
        b: 'Styles focused elements',
        c: 'Styles elements when mouse is over them',
        d: 'Applies styles when mouse hovers over them',
        mmr: 55,
        tags: ["css", "pseudo-classes", "interactivity"]
    },
    {
        question: 'Which method joins all elements of an array into a string?',
        a: 'concat()',
        b: 'merge()',
        c: 'join()',
        d: 'toString()',
        mmr: 55,
        tags: ["javascript", "arrays", "methods"]
    },
    {
        question: 'What is the purpose of the <button> tag in HTML?',
        a: 'To create a link',
        b: 'To add interactivity',
        c: 'To create a clickable button',
        d: 'To define a clickable button',
        mmr: 45,
        tags: ["html", "buttons", "interactivity"]
    },
    {
        question: 'Which CSS property adds a border around an element?',
        a: 'outline',
        b: 'edge',
        c: 'border',
        d: 'border-style',
        mmr: 40,
        tags: ["css", "borders", "styling"]
    },
    {
        question: 'What is an array index?',
        a: 'The size of the array',
        b: 'The array length',
        c: 'The position of an element in the array',
        d: 'The location of an element in the array',
        mmr: 50,
        tags: ["programming", "arrays", "indexing"]
    },
    {
        question: 'Which HTML attribute specifies an alternative text for an image?',
        a: 'title',
        b: 'description',
        c: 'alt',
        d: 'alternate',
        mmr: 55,
        tags: ["html", "images", "accessibility"]
    },
    {
        question: 'What does the "new" keyword do in JavaScript?',
        a: 'Declares a variable',
        b: 'Creates a new instance',
        c: 'Creates a new object instance',
        d: 'Instantiates a new object',
        mmr: 65,
        tags: ["javascript", "objects", "constructors"]
    },
    {
        question: 'Which CSS property controls the order of stacked elements?',
        a: 'layer',
        b: 'stack',
        c: 'z-index',
        d: 'z-order',
        mmr: 60,
        tags: ["css", "positioning", "z-index"]
    },
    {
        question: 'What is the purpose of a callback function?',
        a: 'To call back to the server',
        b: 'To handle async operations',
        c: 'To be executed after another function completes',
        d: 'To execute after another function completes',
        mmr: 75,
        tags: ["javascript", "callbacks", "async"]
    },
    {
        question: 'Which method converts an array to a string in JavaScript?',
        a: 'stringify()',
        b: 'convert()',
        c: 'toString()',
        d: 'toStr()',
        mmr: 55,
        tags: ["javascript", "arrays", "conversion"]
    },
    {
        question: 'What is the purpose of the <label> tag in HTML forms?',
        a: 'To create a heading',
        b: 'To add a caption',
        c: 'To define a label for an input element',
        d: 'To label an input element',
        mmr: 55,
        tags: ["html", "forms", "labels"]
    },
    {
        question: 'Which CSS property makes elements round?',
        a: 'circle',
        b: 'round',
        c: 'border-radius',
        d: 'border-round',
        mmr: 50,
        tags: ["css", "borders", "styling"]
    },
    {
        question: 'What does the "splice()" method do to an array?',
        a: 'Sorts the array',
        b: 'Joins arrays together',
        c: 'Adds or removes elements',
        d: 'Inserts or removes elements',
        mmr: 65,
        tags: ["javascript", "arrays", "methods"]
    },
    {
        question: 'Which HTTP status code indicates "Not Found"?',
        a: '200',
        b: '400',
        c: '404',
        d: '401',
        mmr: 60,
        tags: ["http", "status-codes", "errors"]
    },
    {
        question: 'What is the purpose of the <span> tag in HTML?',
        a: 'To create a section',
        b: 'To create a container',
        c: 'To inline-style a part of text',
        d: 'To style inline text',
        mmr: 55,
        tags: ["html", "inline-elements", "styling"]
    },
    {
        question: 'Which operator increments a value by 1 in JavaScript?',
        a: '+=1',
        b: '+1',
        c: '++',
        d: '+ +',
        mmr: 45,
        tags: ["javascript", "operators", "increment"]
    },
    {
        question: 'What is the purpose of the "src" attribute in HTML?',
        a: 'To set the source code',
        b: 'To define the source',
        c: 'To specify the source file path',
        d: 'To specify the file source path',
        mmr: 50,
        tags: ["html", "attributes", "resources"]
    },
    {
        question: 'Which CSS property controls the space between lines of text?',
        a: 'text-spacing',
        b: 'line-space',
        c: 'line-height',
        d: 'line-spacing',
        mmr: 55,
        tags: ["css", "typography", "spacing"]
    },
    {
        question: 'What does the "filter()" method do to an array?',
        a: 'Sorts the array',
        b: 'Maps the array',
        c: 'Creates a new array with elements that pass a test',
        d: 'Returns elements that pass a test',
        mmr: 70,
        tags: ["javascript", "arrays", "methods"]
    },
    {
        question: 'Which HTML tag creates a dropdown list?',
        a: '<dropdown>',
        b: '<list>',
        c: '<select>',
        d: '<selector>',
        mmr: 55,
        tags: ["html", "forms", "select"]
    },
    {
        question: 'What is the purpose of the "map()" method in JavaScript?',
        a: 'To find an element',
        b: 'To filter an array',
        c: 'To create a new array by transforming each element',
        d: 'To transform each element into a new array',
        mmr: 70,
        tags: ["javascript", "arrays", "methods"]
    },
    {
        question: 'Which CSS property changes the cursor appearance?',
        a: 'pointer',
        b: 'mouse',
        c: 'cursor',
        d: 'mouse-pointer',
        mmr: 50,
        tags: ["css", "cursor", "interactivity"]
    },
    {
        question: 'What is the purpose of responsive web design?',
        a: 'To make websites load faster',
        b: 'To improve performance',
        c: 'To make websites work on different screen sizes',
        d: 'To adapt websites to different screen sizes',
        mmr: 70,
        tags: ["web-design", "responsive", "mobile"]
    },
    {
        question: 'Which method removes whitespace from both ends of a string?',
        a: 'strip()',
        b: 'clean()',
        c: 'trim()',
        d: 'trimWhitespace()',
        mmr: 60,
        tags: ["javascript", "strings", "methods"]
    },
    {
        question: 'What does the "checked" attribute do in HTML?',
        a: 'Validates input',
        b: 'Marks as selected',
        c: 'Pre-selects a checkbox or radio button',
        d: 'Selects a checkbox or radio button',
        mmr: 55,
        tags: ["html", "forms", "attributes"]
    },
    {
        question: 'Which CSS property controls text decoration like underline?',
        a: 'text-style',
        b: 'text-underline',
        c: 'text-decoration',
        d: 'text-decor',
        mmr: 50,
        tags: ["css", "typography", "decoration"]
    },
    {
        question: 'What is the purpose of the "reduce()" method in JavaScript?',
        a: 'To decrease array size',
        b: 'To combine array elements',
        c: 'To reduce an array to a single value',
        d: 'To reduce array to a single value',
        mmr: 75,
        tags: ["javascript", "arrays", "methods"]
    },
    {
        question: 'Which HTML tag creates a numbered list?',
        a: '<nl>',
        b: '<list>',
        c: '<ol>',
        d: '<olist>',
        mmr: 45,
        tags: ["html", "lists", "ordered"]
    },
    {
        question: 'What does the "async" keyword do in JavaScript?',
        a: 'Makes code run faster',
        b: 'Creates asynchronous code',
        c: 'Declares an asynchronous function',
        d: 'Defines an asynchronous function',
        mmr: 80,
        tags: ["javascript", "async", "promises"]
    },
    {
        question: 'Which CSS property controls element width?',
        a: 'size',
        b: 'length',
        c: 'width',
        d: 'w-size',
        mmr: 40,
        tags: ["css", "dimensions", "sizing"]
    },
    {
        question: 'What is the purpose of the "find()" method in JavaScript?',
        a: 'To count elements',
        b: 'To search for elements',
        c: 'To return the first element that matches a condition',
        d: 'To get the first element matching a condition',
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
        b: 'Create grid layouts',
        c: 'Create two-dimensional layouts',
        d: 'Create 2D layouts',
        mmr: 75,
        tags: ["css", "grid", "layout"]
    },
    {
        question: 'Which method checks if an array includes a certain element?',
        a: 'contains()',
        b: 'has()',
        c: 'includes()',
        d: 'hasValue()',
        mmr: 60,
        tags: ["javascript", "arrays", "methods"]
    },
    {
        question: 'What is the purpose of the <nav> tag in HTML5?',
        a: 'To create a button',
        b: 'To add navigation',
        c: 'To define navigation links',
        d: 'To contain navigation links',
        mmr: 60,
        tags: ["html5", "semantic", "navigation"]
    },
    {
        question: 'Which CSS property controls the opacity of an element?',
        a: 'visibility',
        b: 'transparent',
        c: 'opacity',
        d: 'transparency',
        mmr: 55,
        tags: ["css", "opacity", "transparency"]
    },
    {
        question: 'What does the "every()" method do to an array?',
        a: 'Counts all elements',
        b: 'Checks each element',
        c: 'Tests if all elements pass a condition',
        d: 'Checks if all elements pass a condition',
        mmr: 70,
        tags: ["javascript", "arrays", "methods"]
    },
    {
        question: 'Which HTML tag defines the footer of a document?',
        a: '<bottom>',
        b: '<end>',
        c: '<footer>',
        d: '<footerbar>',
        mmr: 55,
        tags: ["html5", "semantic", "footer"]
    },
    {
        question: 'What is the purpose of CSS transitions?',
        a: 'To change colors',
        b: 'To create animations',
        c: 'To animate changes to CSS properties',
        d: 'To transition CSS properties',
        mmr: 70,
        tags: ["css", "transitions", "animations"]
    },
    {
        question: 'Which method reverses the order of elements in an array?',
        a: 'backward()',
        b: 'flip()',
        c: 'reverse()',
        d: 'reversed()',
        mmr: 55,
        tags: ["javascript", "arrays", "methods"]
    },
    {
        question: 'What does the "placeholder" attribute do in HTML?',
        a: 'Sets default value',
        b: 'Sets a hint',
        c: 'Displays hint text in input field',
        d: 'Shows hint text in input field',
        mmr: 50,
        tags: ["html", "forms", "attributes"]
    },
    {
        question: 'Which CSS property controls how items are aligned along the main axis in flexbox?',
        a: 'align-items',
        b: 'flex-align',
        c: 'justify-content',
        d: 'justify-items',
        mmr: 70,
        tags: ["css", "flexbox", "alignment"]
    },
    {
        question: 'What does the "some()" method do to an array?',
        a: 'Returns some elements',
        b: 'Checks some elements',
        c: 'Tests if at least one element passes a condition',
        d: 'Checks if any element passes a condition',
        mmr: 70,
        tags: ["javascript", "arrays", "methods"]
    },
    {
        question: 'Which HTML tag defines the main content of a document?',
        a: '<content>',
        b: '<body>',
        c: '<main>',
        d: '<primary>',
        mmr: 55,
        tags: ["html5", "semantic", "structure"]
    },
    {
        question: 'What is the purpose of CSS media queries?',
        a: 'To play media files',
        b: 'To query databases',
        c: 'To apply styles based on device characteristics',
        d: 'To set styles based on device characteristics',
        mmr: 75,
        tags: ["css", "media-queries", "responsive"]
    },
    {
        question: 'Which method sorts the elements of an array?',
        a: 'order()',
        b: 'arrange()',
        c: 'sort()',
        d: 'sortBy()',
        mmr: 60,
        tags: ["javascript", "arrays", "methods"]
    },
    {
        question: 'What does the "disabled" attribute do in HTML?',
        a: 'Hides an element',
        b: 'Removes an element',
        c: 'Disables an input element',
        d: 'Disables the element',
        mmr: 50,
        tags: ["html", "forms", "attributes"]
    },
    {
        question: 'Which CSS property controls the alignment of flex items on the cross axis?',
        a: 'justify-content',
        b: 'flex-cross',
        c: 'align-items',
        d: 'align-content',
        mmr: 70,
        tags: ["css", "flexbox", "alignment"]
    },
    {
        question: 'What does the "slice()" method do to an array?',
        a: 'Cuts the array in half',
        b: 'Extracts part of an array',
        c: 'Returns a shallow copy of a portion of an array',
        d: 'Returns a copy of a portion of an array',
        mmr: 65,
        tags: ["javascript", "arrays", "methods"]
    },
    {
        question: 'Which HTML tag is used to define an article?',
        a: '<content>',
        b: '<post>',
        c: '<article>',
        d: '<story>',
        mmr: 60,
        tags: ["html5", "semantic", "structure"]
    },
    {
        question: 'What is the purpose of the "transform" property in CSS?',
        a: 'To change colors',
        b: 'To modify elements',
        c: 'To apply 2D or 3D transformations',
        d: 'To apply transformations to elements',
        mmr: 70,
        tags: ["css", "transform", "animations"]
    },
    {
        question: 'Which method finds the index of an element in an array?',
        a: 'findIndex()',
        b: 'position()',
        c: 'indexOf()',
        d: 'indexAt()',
        mmr: 60,
        tags: ["javascript", "arrays", "methods"]
    },
    {
        question: 'What does the "readonly" attribute do in HTML?',
        a: 'Hides the input',
        b: 'Locks the input',
        c: 'Makes the input field read-only',
        d: 'Makes the field read-only',
        mmr: 55,
        tags: ["html", "forms", "attributes"]
    },
    {
        question: 'Which CSS property controls the direction of flex items?',
        a: 'flex-way',
        b: 'direction',
        c: 'flex-direction',
        d: 'flex-orient',
        mmr: 65,
        tags: ["css", "flexbox", "layout"]
    },
    {
        question: 'What does the "concat()" method do to arrays?',
        a: 'Counts elements',
        b: 'Combines arrays',
        c: 'Merges two or more arrays',
        d: 'Joins two or more arrays',
        mmr: 60,
        tags: ["javascript", "arrays", "methods"]
    },
    {
        question: 'Which HTML tag defines a section in a document?',
        a: '<div>',
        b: '<part>',
        c: '<section>',
        d: '<subsection>',
        mmr: 55,
        tags: ["html5", "semantic", "structure"]
    },
    {
        question: 'What is the purpose of the "box-shadow" property in CSS?',
        a: 'To create borders',
        b: 'To add depth effects',
        c: 'To add shadow effects to elements',
        d: 'To apply shadow effects to elements',
        mmr: 60,
        tags: ["css", "effects", "shadows"]
    },
    {
        question: 'Which method checks if a variable is an array?',
        a: 'typeof',
        b: 'isArray',
        c: 'Array.isArray()',
        d: 'Array.isArray',
        mmr: 65,
        tags: ["javascript", "arrays", "validation"]
    },
    {
        question: 'What does the "maxlength" attribute do in HTML?',
        a: 'Sets minimum length',
        b: 'Sets maximum width',
        c: 'Limits the number of characters',
        d: 'Sets maximum character length',
        mmr: 55,
        tags: ["html", "forms", "validation"]
    },
    {
        question: 'Which CSS property controls whether flex items wrap?',
        a: 'flex-break',
        b: 'wrap',
        c: 'flex-wrap',
        d: 'wrap-flex',
        mmr: 65,
        tags: ["css", "flexbox", "layout"]
    },
    {
        question: 'What does the "fill()" method do to an array?',
        a: 'Adds elements',
        b: 'Populates elements',
        c: 'Fills elements with a static value',
        d: 'Fills array with a static value',
        mmr: 65,
        tags: ["javascript", "arrays", "methods"]
    },
    {
        question: 'Which HTML tag defines an aside content?',
        a: '<side>',
        b: '<extra>',
        c: '<aside>',
        d: '<asidebar>',
        mmr: 60,
        tags: ["html5", "semantic", "structure"]
    },
    {
        question: 'What is the purpose of CSS animations?',
        a: 'To load images',
        b: 'To create transitions',
        c: 'To create keyframe-based animations',
        d: 'To create animations with keyframes',
        mmr: 75,
        tags: ["css", "animations", "keyframes"]
    },
    {
        question: 'Which method creates a new array with a specified length?',
        a: 'new Array[]',
        b: 'createArray()',
        c: 'Array(length)',
        d: 'Array.create(length)',
        mmr: 60,
        tags: ["javascript", "arrays", "creation"]
    },
    {
        question: 'What does the "autocomplete" attribute do in HTML?',
        a: 'Validates input',
        b: 'Auto-fills forms',
        c: 'Enables or disables autocomplete',
        d: 'Toggles autocomplete',
        mmr: 60,
        tags: ["html", "forms", "attributes"]
    },
    {
        question: 'Which CSS property sets the order of flex items?',
        a: 'position',
        b: 'sequence',
        c: 'order',
        d: 'item-order',
        mmr: 65,
        tags: ["css", "flexbox", "ordering"]
    },
    {
        question: 'What does the "flat()" method do to an array?',
        a: 'Removes all elements',
        b: 'Collapses nested arrays',
        c: 'Flattens nested arrays',
        d: 'Flattens array by default depth',
        mmr: 70,
        tags: ["javascript", "arrays", "methods"]
    },
    {
        question: 'Which HTML tag defines header content?',
        a: '<top>',
        b: '<head>',
        c: '<header>',
        d: '<hgroup>',
        mmr: 55,
        tags: ["html5", "semantic", "structure"]
    },
    {
        question: 'What is localStorage in web development?',
        a: 'A local server',
        b: 'A client-side storage',
        c: 'A way to store data in the browser',
        d: 'Browser storage for data',
        mmr: 70,
        tags: ["javascript", "storage", "browser"]
    },
    {
        question: 'Which method repeats a string a specified number of times?',
        a: 'duplicate()',
        b: 'multiply()',
        c: 'repeat()',
        d: 'repeatString()',
        mmr: 60,
        tags: ["javascript", "strings", "methods"]
    },
    {
        question: 'What does the "pattern" attribute do in HTML?',
        a: 'Adds styling patterns',
        b: 'Defines input patterns',
        c: 'Specifies a regex for input validation',
        d: 'Validates input with regex',
        mmr: 70,
        tags: ["html", "forms", "validation"]
    },
    {
        question: 'Which CSS property controls how items grow in flexbox?',
        a: 'flex-size',
        b: 'flex-expand',
        c: 'flex-grow',
        d: 'grow-flex',
        mmr: 70,
        tags: ["css", "flexbox", "sizing"]
    },
    {
        question: 'What does the "from()" method do with arrays?',
        a: 'Imports arrays',
        b: 'Converts to array',
        c: 'Creates an array from an array-like object',
        d: 'Makes an array from an array-like object',
        mmr: 70,
        tags: ["javascript", "arrays", "methods"]
    }
];

export default juniorDevQuestions;
