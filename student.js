let students = [ {
    name: "Kwabena",
    answers: ["A", "B", "C", "D", "E"],
    score: 0,
},

{
    name: "Elvis",
    answers: ["C", "B", "C", "J", "E"],
    score: 0,
    },

    {
    name: "Evans",
    answers: ["A", "B", "C", "D", "E", "H"],
    score: 0,
    },

{
    name: "Cecilia",
    answers: ["A", "B", "C", "D", "E", "F", "G", "H", "I"],
    score: 0,
    }];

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

for (let i = 0; i < students.length; i++) {
    if(students[i].score = checkAnswers(answers, students[i].answers));
    console.log(`${students[i].name}'s score is ${students[i].score}/${answers.length}`);
}