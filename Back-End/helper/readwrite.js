// Script for reading and writing character data to and from JSON files.
// Access to file system
const fs = require("fs")

// Function to read character data from a JSON file.
function readCharacterData(path) {
    const data = fs.readFileSync(path)
    return !data.length ? [] : JSON.parse(data)
}

// Function to write character data to a JSON file.
function saveCharacterData(path, data) {
    fs.writeFile(path, JSON.stringify(data), err => {
        if (err) console.log(err)
    })
}

//Export functions
module.exports = { readCharacterData, saveCharacterData }