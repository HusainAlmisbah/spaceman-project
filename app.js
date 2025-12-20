/*-------------------------------- Constants --------------------------------*/
const alphabetLetter = [
    "A",
    "B",
    "C",
    "D",
    "E",
    "F",
    "J",
    "K",
    "L",
    "M",
    "N",
    "O",
    "P",
    "Q",
    "R",
    "S",
    "T",
    "U",
    "V",
    "W",
    "X",
    "Y",
    "Z",

]

//A, B, C, D, E, F, G, H, I, J, K, L, M, N, O, P, Q, R, S, T, U, V, W, X, Y, Z

const wordsArr = [
    {
        word: "ITALY",
        question: "Which country lifted the trophy in Germany 2006?",
        hint: "The team that won the 2006 World Cup"

    },

    {
        word: "CANNAVARO",
        question: "Who was the captain of Italy in 2006?",
        hint: "Italy's captain and Ballon d'Or winner"

    },

    {
        word: "ZIDANE",
        question: "Which French player was sent off in the final?",
        hint: "France's legend who headbutted Materazzi"

    },

    {
        word: "MATERAZZI",
        question: "Who scored in the final and was headbutted by Zidane?",
        hint: "The Italian defender involved in the final incident"

    },

    {
        word: "BERLIN",
        question: "In which city was the 2006 World Cup final played?",
        hint: "City where the final match took place"

    },

    {
        word: "LUCA TONI",
        question: "Who was Italy's powerful No. 9 in 2006?",
        hint: "Italy's main striker during the tournament"

    },

    {
        word: "LIPPI",
        question: "Who coached Italy to victory in 2006?",
        hint: "Italy's World Cup-winning coach"

    },

    {
        word: "BUFFON",
        question: "Who was Italy's goalkeeper in the final?",
        hint: "Italy's legendary goalkeeper"

    },

    {
        word: "PIRLO",
        question: "Who assisted Italy's goal in the final with a corner kick?",
        hint: "Italy's playmaker and set-piece specialist"

    },

    {
        word: "GROSSO",
        question: "Who scored the winning penalty for Italy?",
        hint: "Scored Italy's final penalty in the shootout"

    },

    {
        word: "FRANCE",
        question: "Which team lost the final to Italy?",
        hint: "Finished runner-up in the tournament"

    },

    {
        word: "KLOSE",
        question: "Which German striker was top scorer in 2006?",
        hint: "Won the Golden Boot with 5 goals"

    },

    {
        word: "GERMANY",
        question: "Which country hosted the tournament?",
        hint: "The host nation of the 2006 World Cup"
    },

    {
        word: "PENALTY",
        question: "How was the 2006 World Cup final decided?",
        hint: "How Italy won the final match"

    },

    {
        word: "TURIN",
        question: "In which Italian city is Juventus based?",
        hint: "Several Italian squad members played for Juventus"

    },

    {
        word: "EXTRA TIME",
        question: "In which period of the match did the headbutt happen?",
        hint: "When Zidane scored his penalty and headbutted occurred"
    },

    {
        word: "BACKHEEL",
        question: "What technique did Zidane use to assist Henry vs Brazil?",
        hint: "The famous assist by Zidane vs Brazil"

    },

    {
        word: "PODOLSKI",
        question: "Who was named the Best Young Player of 2006?",
        hint: "Won Best Young Player award"

    },

    {
        word: "RIGORE",
        question: "What do Italians call a penalty kick?",
        hint: "Italian word meaning penalty"

    },

    {
        word: "AZZURRI",
        question: "What is Italy's football team nickname?",
        hint: "Nickname for the Italian national team"

    }
]


console.log(wordsArr [0].word)
console.log(wordsArr [0].question) 
console.log(wordsArr [0].hint)


/*
const wordArr = [
    "ITALY",

    "CANNAVARO",

    "ZIDAN",

    "MATERAZZI",
     
    "BERLIN",

    "LUCA TONI",

    "LIPPI",
 
    "BUFFON",

    "PIRLO",
 
    "GROSSO",
  
    "FRANCE",
  
    "KLOSE",
 
    "GERMANY",

    "PENALTY",

    "TURIN",

    "EXTRA TIME",

    "BACKHEEL",

    "PODOLSKI",
 
    "RIGORE",

    "AZZURRI",


]

/*
const questionsArr = [

    //ITALY
    "Which country lifted the trophy in Germany 2006?",
    

    //CANNAVARO
    "Who was the captain of Italy in 2006?",

 
    //ZIDANE
    "Which French player was sent off in the final?",

  
    //MATERAZZI
    "Who scored in the final and was headbutted by Zidane?",

  
    //BERLIN
    "In which city was the 2006 World Cup final played?",

 
    //LUCA TONI
    "Who was Italy's powerful No. 9 in 2006?",

 
    //LIPPI
    "Who coached Italy to victory in 2006?",

 
    //BUFFON
    "Who was Italy's goalkeeper in the final?",

  
    //PIRLO
    "Who assisted Italy's goal in the final with a corner kick?",

 
    //GROSSO
    "Who scored the winning penalty for Italy?",

  
    //FRANCE
    "Which team lost the final to Italy?",

  
    //KLOSE
    "Which German striker was top scorer in 2006?",

 
    //GERMANY
    "Which country hosted the tournament?",

  
    //PENALTY
    "How was the 2006 World Cup final decided?",


    //TURIN
    "In which Italian city is Juventus based?",

 
    //EXTRA TIME
    "In which period of the match did the headbutt happen?",


    //BACKHEEL
    "What technique did Zidane use to assist Henry vs Brazil?",


    //PODOLSKI
    "Who was named the Best Young Player of 2006?",


    //RIGORE
    "What do Italians call a penalty kick?",

        
    //AZZURRI
    "What is Italy's football team nickname?",



]


const hintArr = [

    //ITALY
    "The team that won the 2006 World Cup",
    

    //CANNAVARO
    "Italy's captain and Ballon d'Or winner",

 
    //ZIDANE
    "France's legend who headbutted Materazzi",

  
    //MATERAZZI
    "The Italian defender involved in the final incident",

  
    //BERLIN
    "City where the final match took place",

 
    //LUCA TONI
    "Italy's main striker during the tournament",

 
    //LIPPI
    "Italy's World Cup-winning coach",

 
    //BUFFON
    "Italy's legendary goalkeeper",

  
    //PIRLO
    "Italy's playmaker and set-piece specialist",

 
    //GROSSO
    "Scored Italy's final penalty in the shootout",

  
    //FRANCE
    "Finished runner-up in the tournament",

  
    //KLOSE
    "Won the Golden Boot with 5 goals",

 
    //GERMANY
    "The host nation of the 2006 World Cup",
  
    //PENALTY
    "How Italy won the final match",


    //TURIN
    "Several Italian squad members played for Juventus",

 
    //EXTRA TIME
    "When Zidane scored his penalty and headbutted occurred",

    //BACKHEEL
    "The famous assist by Zidane vs Brazil",


    //PODOLSKI
    "Won Best Young Player award",


    //RIGORE
    "Italian word meaning penalty",
        
    //AZZURRI
    "Nickname for the Italian national team",



]
/*

/*

//ITALY	The team that won the 2006 World Cup.	Which country lifted the trophy in Germany 2006?
//CANNAVARO	Italy's captain and Ballon d'Or winner.	Who was the captain of Italy in 2006?
//ZIDANE	France's legend who headbutted Materazzi.	Which French player was sent off in the final?
//MATERAZZI	The Italian defender involved in the final incident.	Who scored in the final and was headbutted by Zidane?
//BERLIN	City where the final match took place.	In which city was the 2006 World Cup final played?
//LUCA TONI	Italy's main striker during the tournament.	Who was Italy's powerful No. 9 in 2006?
//LIPPI	Italy's World Cup–winning coach.	Who coached Italy to victory in 2006?
//BUFFON	Italy's legendary goalkeeper.	Who was Italy's goalkeeper in the final?
//PIRLO	Italy's playmaker and set-piece specialist.	Who assisted Italy's goal in the final with a corner kick?
//GROSSO	Scored Italy's final penalty in the shootout.	Who scored the winning penalty for Italy?
//FRANCE	Finished runner-up in the tournament.	Which team lost the final to Italy?
//KLOSE	Won the Golden Boot with 5 goals.	Which German striker was top scorer in 2006?
//GERMANY	The host nation of the 2006 World Cup.	Which country hosted the tournament?
//PENALTY	How Italy won the final match.	How was the 2006 World Cup final decided?
//TURIN	Several Italian squad members played for Juventus.	In which Italian city is Juventus based?
//EXTRA TIME	When Zidane scored his penalty and headbutted occurred.	In which period of the match did the headbutt happen?
//BACKHEEL	The famous assist by Zidane vs Brazil.	What technique did Zidane use to assist Henry vs Brazil?
//PODOLSKI	Won Best Young Player award.	Who was named the Best Young Player of 2006?
//RIGORE	Italian word meaning penalty.	What do Italians call a penalty kick?
//AZZURRI	Nickname for the Italian national team.	What is Italy's football team nickname?


*/

const questionDisplay = document.querySelector("#question")
const displayWord = document.querySelector("#displayWord");
const keys = document.querySelectorAll(".button-letter")
const hintDisplay = document.querySelector("#hint");   
const nextButton = document.querySelector("#next");
const resetButton = document.querySelector("#reset");
const winLoseCount = document.querySelector("#winLoseCount");




/*-------------------------------- Variables --------------------------------*/
//let cpuChoice = Math.floor(Math.random() * 20)

let currentIndex = Math.floor(Math.random() * wordsArr.length);
let cpuChoice = currentIndex;

let wordx = wordsArr[cpuChoice].word

let letters = wordx.split('')

let question;

let lives = 6;
let wrongAttempts = 0;


//let hint;



let answer = [];

for (let i = 0; i < wordx.length; i++) {
  if (wordx[i] === " ") {
    answer.push(" ");
  } else {
    answer.push("_");
  }
}
console.log(answer)
console.log(letters)




/*------------------------ Cached Element References ------------------------*/



/*----------------------------- Event Listeners -----------------------------*/
nextButton.addEventListener("click", setNewWord);
resetButton.addEventListener("click", resetGame);



/*-------------------------------- Functions --------------------------------*/

console.log(wordx)

function discerption(){
    if(wordx === wordsArr [0].word){
        question = wordsArr [0].question
    } else if(wordx === wordsArr [1].word){
        question = wordsArr [1].question
    } else if(wordx === wordsArr [2].word){
        question = wordsArr [2].question
    } else if(wordx === wordsArr[3].word){
        question = wordsArr [3].question
    } else if(wordx === wordsArr[4].word){
        question = wordsArr [4].question
    } else if(wordx === wordsArr[5].word){
        question = wordsArr[5].question
    } else if(wordx === wordsArr [6].word){
        question = wordsArr [6].question
    } else if(wordx === wordsArr [7].word){
        question = wordsArr [7].question
    } else if(wordx === wordsArr [8].word){
        question = wordsArr [8].question
    } else if(wordx === wordsArr [9].word){
        question = wordsArr [9].question
    } else if(wordx === wordsArr [10].word){
        question = wordsArr [10].question
    } else if(wordx === wordsArr [11].word){
        question = wordsArr [11].question
    } else if(wordx === wordsArr [12].word){
        question = wordsArr [12].question
    } else if(wordx === wordsArr [13].word){
        question = wordsArr [13].question
    } else if(wordx === wordsArr [14].word){
        question = wordsArr [14].question
    } else if(wordx === wordsArr [15].word){
        question = wordsArr [15].question
    } else if(wordx === wordsArr [16].word){
        question = wordsArr [16].question
    } else if(wordx === wordsArr [17].word){
        question = wordsArr [17].question
    } else if(wordx === wordsArr [18].word){
        question = wordsArr [18].question
    } else if(wordx === wordsArr [19].word){
        question = wordsArr [19].question
    }
    console.log(question)
    questionDisplay.textContent = question
}


function setNewWord() {

    currentIndex = currentIndex + 1;

    if (currentIndex >= wordsArr.length) {
        currentIndex = 0;
    }

    cpuChoice = currentIndex;

    wordx = wordsArr[cpuChoice].word;
    letters = wordx.split('');
    answer = [];
        for (let i = 0; i < wordx.length; i++) {
            if (wordx[i] === " ") {
                answer.push(" ");
            } else {
                answer.push("_");
            }
        }
    discerption();

    hintDisplay.textContent = "";

    lives = 6;
    wrongAttempts = 0;
    winLoseCount.textContent = `6/${wrongAttempts}`;


    displayWord.textContent = answer.join(" ");

    keys.forEach(button => {
        button.disabled = false;
    });

    console.log("New word: ", wordx);
    

}


function resetGame() {
    answer = [];
        for (let i = 0; i < wordx.length; i++) {
            if (wordx[i] === " ") {
                answer.push(" ");
            } else {
                answer.push("_");
            }
        }
    displayWord.textContent = answer.join(" ");


    
    hintDisplay.textContent = "";

    
    lives = 6;
    wrongAttempts = 0;
    winLoseCount.textContent = `6/${wrongAttempts}`;


    discerption();

    keys.forEach(button => {
        button.disabled = false;
    });

    console.log("Game reset for word:", wordx);
    }




function checkAnswer() {
 
}




function drawUnderscores(){

}
console.log('answer: ',answer)
displayWord.textContent = answer.join(" ");


console.log(keys)
 keys.forEach(button => {
    button.addEventListener("click", () => {
      const letter = button.textContent;
        console.log(letters)
        console.log(letter)
      if (letters.includes(letter)) {
        console.log("Correct Select");

        letters.forEach((ltr, index) => {
            if (ltr === letter) {
            answer[index] = letter;
            console.log(answer);
            }
        });

        displayWord.textContent = answer.join(" ");

        if (!answer.includes("_")) {
            winLoseCount.textContent = "You win!";

            keys.forEach(btn => {
            btn.disabled = true;
            });
        }
        displayWord.textContent = answer.join(" ");
    } else {
            console.log("Wrong Select");
            wrongAttempts++;

            winLoseCount.textContent = `6/${wrongAttempts}`;

            if (wrongAttempts === 2) {
                hintDisplay.textContent = wordsArr[cpuChoice].hint;
            }

            if (wrongAttempts === 6) {
                displayWord.textContent = letters.join(" ");
                winLoseCount.textContent = "You Lose";
                keys.forEach(btn => {
                btn.disabled = true;
                });
        }
        }


      button.disabled = true;
    });
  });



console.log(wordx)
discerption()
checkAnswer()