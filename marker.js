let answers = ["A", "B", "C", "D"];

let Kofi = ["A", "B", "C", "B"];
let Ama = ["A", "A", "C", "B"];
let Kwabena = ["A", "B", "C"];

function checkAnswers(answers, student) { 
   let score = 0;
    for (let i = 0; i < answers.length; i++) {
        if (answers[i] === student[i]) {
            score += 1;
          
        }
        
    }
    return score;
}
let amaScore = checkAnswers(answers, Ama);
console.log("Ama's score is: " + amaScore);

let kofiScore = checkAnswers(answers, Kofi);
console.log("Kofi's score is: " + kofiScore);

let kwabenaScore = checkAnswers(answers, Kwabena);
console.log("Kwabena's score is: " + kwabenaScore);