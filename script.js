const Quiz_Data=[
    {
        question:"Who is known as the King of Pop?",
        a:"Justin Bieber",
        b:"Michael Jackson",
        c:"Elvis Presley",
        d:"Prince",
        correct:"b"
    } ,
    {
        question:"What is the name of Harry Potter's owl?",
        a:"Hedwig",
        b:"Fawkes",
        c:"Scrabblers",
        d:"Errol",
        correct:"a"
    },
    {
        question:"Which country is known as the Land of Rising Sun?",
        a:"China",
        b:"Japan",
        c:"South Korea",
        d:"Thailand",
        correct:"b"
    },
    {
        question:"How many countries are there on Earth?",
        a:"192",
        b:"195",
        c:"196",
        d:"198",
        correct:"b"
    },
    {
        question:"What is the chemical symbol for water?",
        a:"CO2",
        b:"O2",
        c:"H2O",
        d:"H2O2",
        correct:"c"
    },
    {
        question:"Who played the character of Captain America in the Marvel Cinematic Universe?" ,
        a:"Chris Hemsworth",
        b:"Chris Evans",
        c:"Robert Downey Jr.",
        d:"Mark Ruffalo",
        correct:"b"
    },
    {
        question:"Which of these movies was released first?",
        a:"The Avengers",
        b:"Iron Man 3",
        c:"Guardians of the Galaxy",
        d:"Thor: Ragnarok",
        correct:"c"
    },
    {
        question:"What is the national flower of Japan?",
        a:"Rose",
        b:"Cherry Blossom",
        c:"Orchid",
        d:"Sunflower",
        correct:"b"
    },
    {
        question:"Which country is famous for inventing pizza?",
        a:"Greece",
        b:"Spain",
        c:"France",
        d:"Italy",
        correct:"d"
    },
    {
        question:"Which organ in the human body is primarily responsible for pumping blood?",
        a:"Brain",
        b:"Stomach",
        c:"Heart",
        d:"Lungs",
        correct:"c"
    },
    {
        question:"What is the process by which plants make their food using sunlight?",
        a:"Respiration",
        b:"Photosynthesis",
        c:"Transpiration",
        d:"Germination",
        correct:""
    },
    {
        question:"In which year did the Titanic sink?",
        a:"1900",
        b:"1912",
        c:"1920",
        d:"1935",
        correct:"b"
    },
    {
        question:"Which country’s flag features a red maple leaf?",
        a:"United States",
        b:"Canada",
        c:"Australia",
        d:"United Kingdom",
        correct:"b"
    },
    {
        question:"Who was the first woman to fly solo across the Atlantic Ocean?",
        a:"Amelia Earhart",
        b:"Sally Ride",
        c:"Bessie Coleman",
        d:"Jacqueline Cochran",
        correct:"a"
    },
    {
        question:"What is the largest island in the world?",
        a:"Greenland",
        b:"Australia",
        c:"Borneo",
        d:"Madagascar",
        correct:"a"
    },
    {
        question:"Which river is the longest in the world?",
        a:"Amazon River",
        b:"Nile River",
        c:"Yangtze River",
        d:"Mississippi River",
        correct:"b"
    },
    {
        question:"Who wrote The Great Gatsby?",
        a:"F. Scott Fitzgerald",
        b:"Ernest Hemingway",
        c:"Mark Twain",
        d:"Harper Lee",
        correct:"a"
    },
    {
        question:"What is the name of the wizarding school in Harry Potter?",
        a:"Hogwarts",
        b:"Durmstrang",
        c:"Beauxbatons",
        d:"Ilermony",
        correct:"a"
    },
    {
        question:"Who holds the record for the most Olympic gold medals in history?",
        a:"Usain Bolt",
        b:"Simone Biles",
        c:"Michael Phelps",
        d:"Katie Ledecky",
        correct:"c"
    },
    {
        question:"Which sport is known as the king of sports?",
        a:"Basketball",
        b:"Tennis",
        c:"Baseball",
        d:"Soccer",
        correct:"d"
    },
    {
        question:"Which country’s flag has a red design with a white cross in the middle?",
        a:"Switzerland",
        b:"Denmark",
        c:"Malta",
        d:"Greece",
        correct:"a"
    },
    {
        question:"Which singer is known for the hit songs Shake It Off and Blank Space?",
        a:"Selena Gomez",
        b:"Ariana Grande",
        c:"Taylor Swift",
        d:"Billie Eilish",
        correct:"c"
    },
    {
        question:"What band was Freddie Mercury the lead singer of?",
        a:"The Beatles",
        b:"Led Zeppilin",
        c:"The Rolling Stones",
        d:"Queen",
        correct:"d"
    },
    {
        question:"In Frozen, what is the name of Elsa's sister?",
        a:"Anna",
        b:"Elsa",
        c:"Moana",
        d:"Rapunzel",
        correct:"a"
    },
    {
        question:"What year did the first iPhone release?",
        a:"2005",
        b:"2007",
        c:"2010",
        d:"2012",
        correct:"b"
    },
]
let currentquiz=0;
let score=0;
var incorrect=0;
let time=0;
let timer=0;


const questionel=document.getElementById("question");
const answer=document.querySelectorAll(".answer");
const a_text=document.getElementById("a_text");
const b_text=document.getElementById("b_text");
const c_text=document.getElementById("c_text");
const d_text=document.getElementById("d_text");
const submit_button=document.getElementById("submit");
const timerel=document.getElementById("timer");

loadquiz();
startTimer();
function loadquiz() {
    deselect_answer();
    time=15;
    const data=Quiz_Data[currentquiz]
    questionel.innerText=data.question;
    a_text.innerText=data.a;
    b_text.innerText=data.b;
    c_text.innerText=data.c;
    d_text.innerText=data.d;
}

function deselect_answer() {
    answer.forEach(a=>a.checked=false);
}

function startTimer() {
    clearInterval(timer);
    timer=setInterval(()=>{
        timerel.innerText=`Time: ${time}s`;
        time--;
        if(time<0) {
            nextquestion();
        }
    },1000);
}

function nextquestion() {
    clearInterval(timer);
    currentquiz++;
    if (currentquiz<Quiz_Data.length) {
        loadquiz();
        startTimer();
    }
    else {
        showResult();
    }
}

submit_button.addEventListener("click",()=> {
    const ans=getselected();
    if (!ans) {
        alert("Select an answer")
    }
    if (ans==Quiz_Data[currentquiz].correct) {
        score++;
    }
    else {
        incorrect++;    
    }
    nextquestion();
})

function getselected() {
    let ans;
    answer.forEach(a=> {
        if (a.checked) {
            ans=a.id
        }
    })
    return ans;
}

function showResult() {
    document.querySelector(".quiz-container").innerHTML=`
    <h2>Correct Answers: ${score}</h2>
    <h2>Incorrect Answers: ${incorrect}</h2>
    <h1>Total Score: ${score+incorrect}</h1>
    <h1>Your Score: ${score}/${Quiz_Data.length}</h1>
    <button onclick="location.reload()">Restart Quiz</button>
    `
}