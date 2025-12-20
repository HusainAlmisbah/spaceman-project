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

/*const wordsArr = [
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
*/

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

//ITALY	The team that won the 2006 World Cup.	Which country lifted the trophy in Germany 2006?
//CANNAVARO	Italy’s captain and Ballon d’Or winner.	Who was the captain of Italy in 2006?
//ZIDANE	France’s legend who headbutted Materazzi.	Which French player was sent off in the final?
//MATERAZZI	The Italian defender involved in the final incident.	Who scored in the final and was headbutted by Zidane?
//BERLIN	City where the final match took place.	In which city was the 2006 World Cup final played?
//LUCA TONI	Italy’s main striker during the tournament.	Who was Italy’s powerful No. 9 in 2006?
//LIPPI	Italy’s World Cup–winning coach.	Who coached Italy to victory in 2006?
//BUFFON	Italy’s legendary goalkeeper.	Who was Italy’s goalkeeper in the final?
//PIRLO	Italy’s playmaker and set-piece specialist.	Who assisted Italy’s goal in the final with a corner kick?
//GROSSO	Scored Italy’s final penalty in the shootout.	Who scored the winning penalty for Italy?
//FRANCE	Finished runner-up in the tournament.	Which team lost the final to Italy?
//KLOSE	Won the Golden Boot with 5 goals.	Which German striker was top scorer in 2006?
//GERMANY	The host nation of the 2006 World Cup.	Which country hosted the tournament?
//PENALTY	How Italy won the final match.	How was the 2006 World Cup final decided?
//TURIN	Several Italian squad members played for Juventus.	In which Italian city is Juventus based?
//EXTRA TIME	When Zidane scored his penalty and headbutted occurred.	In which period of the match did the headbutt happen?
//BACKHEEL	The famous assist by Zidane vs Brazil.	What technique did Zidane use to assist Henry vs Brazil?
//PODOLSKI	Won Best Young Player award.	Who was named the Best Young Player of 2006?
//RIGORE	Italian word meaning penalty.	What do Italians call a penalty kick?
//AZZURRI	Nickname for the Italian national team.	What is Italy’s football team nickname?


*/

const hintH2 = document.querySelector("#h2")
const displayWord = document.querySelector("#displayWord");
const keys = document.querySelectorAll("#keyboard")

/*-------------------------------- Variables --------------------------------*/
let cpuChoice = Math.floor(Math.random() * 20)

let word = wordArr[cpuChoice]

let letters = word.split("")

let question;

let hint;


let answer = Array(wordArr.length).fill("_")
console.log(answer)
console.log(letters)


/*------------------------ Cached Element References ------------------------*/



/*----------------------------- Event Listeners -----------------------------*/



/*-------------------------------- Functions --------------------------------*/

function discerption(){
if(word === "ITALY"){
    question = "Which country lifted the trophy in Germany 2006?"
} else if(word === "CANNAVARO"){
    question = "Who was the captain of Italy in 2006?"
} else if(word === "ZIDANE"){
    question = "Which French player was sent off in the final?"
} else if(word === "MATERAZZI"){
    question = "Who scored in the final and was headbutted by Zidane?"
} else if(word === "BERLIN"){
    question = "In which city was the 2006 World Cup final played?"
} else if(word === "LUCA TONI"){
    question = "Who was Italy's powerful No. 9 in 2006?"
} else if(word === "LIPPI"){
    question = "Hint: Italy's World Cup-winning coach"
} else if(word === "BUFFON"){
    question = "Who was Italy's goalkeeper in the final?"
} else if(word === "PIRLO"){
    question = "Who assisted Italy's goal in the final with a corner kick?"
} else if(word === "GROSSO"){
    question = "Who scored the winning penalty for Italy?"
} else if(word === "FRANCE"){
    question = "Which team lost the final to Italy?"
} else if(word === "KLOSE"){
    question = "Which German striker was top scorer in 2006?"
} else if(word === "GERMANY"){
    question = "Which country hosted the tournament?"
} else if(word === "PENALTY"){
    question = "How was the 2006 World Cup final decided?"
} else if(word === "TURIN"){
    question = "In which Italian city is Juventus based?"
} else if(word === "EXTRA TIME"){
    question = "In which period of the match did the headbutt happen?"
} else if(word === "BACKHEEL"){
    question = "What technique did Zidane use to assist Henry vs Brazil?"
} else if(word === "PODOLSKI"){
    question = "Who was named the Best Young Player of 2006?"
} else if(word === "RIGORE"){
    question = "What do Italians call a penalty kick?"
} else if(word === "AZZURRI"){
    question = "What is Italy's football team nickname?"
}
hintH2.textContent = question
}

function checkAnswer() {
  keys.forEach(button => {
    button.addEventListener("click", () => {
      const letter = button.textContent;

      if (letters.includes(letter)) {
        console.log("Correct Select");

        letters.forEach((ltr, index) => {
          if (ltr === letter) {
            answer[index] = letter;
          }
        });

        displayWord.textContent = answer.join(" ");
      } else {
        console.log("Wrong Select");
      }

      button.disabled = true;
    });
  });
}


displayWord.textContent = answer.join(" ");





console.log(word)
discerption()
checkAnswer()