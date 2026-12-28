const fs = require("fs/promises")

async function readNote() {
    try {
        let data = await
            fs.readFile("note.txt", "utf-8")
        console.log(data)
    }
    catch (error) { 
        console.log("Can not read files at the moment")
    }
    


} readNote();
console.log("Doing other work")