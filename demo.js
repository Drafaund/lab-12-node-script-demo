// Subtask 3.1: Import the built-in File System module
const fs = require('fs');

// Subtask 3.2: Write a file using fs.writeFile
const fileName = 'message.txt';
const content = 'Hello from Node.js!\nThis file was created by a server-side script, not a browser.';

fs.writeFile(fileName, content, (err) => {
    if (err) {
        console.error('Error writing file:', err.message);
        return;
    }
    console.log(`File '${fileName}' created successfully!`);
});
