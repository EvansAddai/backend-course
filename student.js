let students = {
    name: "Kwabena",
    answers: ["A", "B", "C", "D", "E"],
    score: 0,
}
let answers = ["A", "B", "D", "D", "E", "F", "G", "H", "I", "J"];

function checkAnswers(answers, student) { 
   let score = 0;
    for (let i = 0; i < answers.length; i++) {
        if (answers[i] === student[i]) {
            score += 1;
          
        }
        
    }
    return score;
}
students.score = checkAnswers(answers, students.answers);
console.log(`${students.name}'s score is ${students.score}/${answers.length}`);
console.log(students.score)