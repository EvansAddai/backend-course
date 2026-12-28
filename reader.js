
const fs = require("fs")
function showNote(error, data) { 
    if (error) {
        console.log("Can not read the file.")
       return ;
    }  
    console.log(data)
   


}
console.log("Reading file")

fs.readFile("note.txt","utf-8",showNote)

fs.readFile("notes.txt", "utf-8", showNote)

console.log("Doing other works")