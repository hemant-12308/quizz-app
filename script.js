const startScreen = document.getElementById("start-screen");
const quizContainer = document.getElementById("quiz-container");
const resultScreen = document.getElementById("result-screen");
const startBtn = document.getElementById("start-btn");
const nextBtn = document.getElementById("next-btn");
const retryBtn = document.getElementById("retry-btn");
const timerDisplay = document.getElementById("timer");
const questionText = document.getElementById("question-text");
const answerButtons = document.getElementById("answer-buttons");
const questionCount = document.getElementById("question-count");
const highScoreDisplay = document.getElementById("high-score");
const correctSound = document.getElementById("correct-sound");
const wrongSound = document.getElementById("wrong-sound");
const progress = document.getElementById("progress");
const resultMessage = document.getElementById("result-message");

let questions = [
  {
    question: "Inside which HTML element do we put the JavaScript?",
    answers: ["<js>", "<scripting>", "<javascript>", "<script>"],
    correct: 3,
  },
  {
    question: "What does CSS stand for?",
    answers: [
      "Creative Style Sheets",
      "Computer Style Sheets",
      "Cascading Style Sheets",
      "Colorful Style Sheets",
    ],
    correct: 2,
  },
  {
    question: "What is the correct HTML for creating a hyperlink?",
    answers: [
      "Itonlineclub.tk",
      "Itonlineclub.tk",
      "Itonlineclub.tk",
      "Http://itonlineclub.tk",
    ],
    correct: 2,
  },
  {
    question: "What does HTML stands for?",
    answers: [
      "Hyperlinks and Text Markup Language",
      "Hyper Text Markup Language",
      "Home Tool Markup Language",
    ],
    correct: 1,
  },
  {
    question:
      "Arrays in JavaScript are defined by which of the following statements?",
    answers: [
      "It is an ordered list of values",
      "It is an ordered list of objects",
      "It is an ordered list of string",
      "It is an ordered list of functions",
    ],
    correct: 0,
  },
  {
    question: "Which of the following is not javascript data types?",
    answers: [
      "Null type",
      "Undefined type",
      "Number type",
      "All of the mentioned",
    ],
    correct: 3,
  },
  {
    question:
      "Where is Client-side JavaScript code is embedded within HTML documents?",
    answers: [
      "A URL that uses the special javascript:code",
      "A URL that uses the special javascript:protocol",
      "A URL that uses the special javascript:encoding",
      "A URL that uses the special javascript:stack",
    ],
    correct: 1,
  },
  {
    question:
      "Which of the following object is the main entry point to all client-side JavaScript features and APIs?",
    answers: ["Position", "Window", "Standard", "Location"],
    correct: 1,
  },
  {
    question: "Why JavaScript Engine is needed?",
    answers: [
      "Both Compiling & Interpreting the JavaScript",
      "Parsing the javascript",
      "Interpreting the JavaScript",
      "Compiling the JavaScript",
    ],
    correct: 2,
  },
  {
    question:
      "Which of the following is the property that is triggered in response to JS errors?",
    answers: ["onclick", "onerror", "onmessage", "onexception"],
    correct: 1,
  },
  {
    question: "Which of the following is not a framework?",
    answers: ["JavaScript .NET", "JavaScript", "Cocoa JS", "jQuery"],
    correct: 1,
  },
  {
    question: "Why event handlers is needed in JS?",
    answers: [
      "Allows JavaScript code to alter the behaviour of windows",
      "Adds innerHTML page to the code",
      "Change the server location",
      "Performs handling of exceptions and occurrences",
    ],
    correct: 0,
  },
  {
    question:
      "Which of the following methods/operation does javascript use instead of == and !=?",
    answers: [
      "JavaScript uses equalto()",
      "JavaScript uses equals() and notequals() instead",
      "JavaScript uses bitwise checking",
      "JavaScript uses === and !== instead",
    ],
    correct: 3,
  },
  {
    question: "Which of the following scoping type does JavaScript use?",
    answers: ["Sequential", "Segmental", "Lexical", "Literal"],
    correct: 2,
  },
  {
    question: "Which is the correct way to create an object in JavaScript?",
    answers: [
      "let obj = Object()",
      'let obj = { key: "value" }',
      'let obj = new Object("key", "value")',
      "let obj = Object.create()",
    ],
    correct: 1,
  },
  {
    question: "Which of the following creates a deep copy of an object?",
    answers: [
      "JSON.stringify() and JSON.parse()",
      "Object.assign()",
      "Object.create()",
      "Object.freeze()",
    ],
    correct: 0,
  },
  {
    question: "Which method is used to attach an event listener to an element?",
    answers: [
      "addEvent()",
      "attachListener()",
      "addEventListener()",
      "onEvent()",
    ],
    correct: 2,
  },
  {
    question: "What event is triggered when a user clicks on an element?",
    answers: ["change", "mouseover", "click", "keydown"],
    correct: 2,
  },
  {
    question: "Which method prevents the default behavior of an event?",
    answers: [
      "stopDefault()",
      "preventDefault()",
      "cancelDefault()",
      "stopPropagation()",
    ],
    correct: 1,
  },
  {
    question: "Which event is fired when a key is pressed down?",
    answers: ["keyup", "keydown", "keypress", "keychange"],
    correct: 1,
  },
  {
    question:
      "Which keyword is used to declare a variable that cannot be reassigned?",
    answers: ["var", "let", "const", "static"],
    correct: 2,
  },
  {
    question: "Which of the following is a primitive data type in JavaScript?",
    answers: ["Array", "Object", "Function", "Symbol"],
    correct: 3,
  },
  {
    question:
      "Which of the following array methods can be used to add one or more elements to the end of an array?",
    answers: ["push()", "pop()", "unshift()", "shift()"],
    correct: 0,
  },
  {
    question: "How do you loop through an array in JavaScript?",
    answers: [
      "while (i < arr.length)",
      "do while (i < arr.length)",
      "for (i = 0; i < arr.length; i++)",
      "for each (element in arr)",
    ],
    correct: 2,
  },
];

let currentQuestionIndex = 0;
let score = 0;
let timeLeft = 30;
let timer;

function startQuiz() {
  startScreen.classList.add("hidden");
  quizContainer.classList.remove("hidden");
  score = 0;
  currentQuestionIndex = 0;
  showQuestion();
  startTimer();
}

function startTimer() {
  timeLeft = 30;
  timerDisplay.style.background = "green";
  timer = setInterval(() => {
    timeLeft--;
    timerDisplay.textContent = `00:${
      timeLeft < 10 ? "0" + timeLeft : timeLeft
    }`;
    if (timeLeft <= 15) timerDisplay.style.background = "yellow";
    if (timeLeft <= 5) timerDisplay.style.background = "red";
    if (timeLeft <= 0) {
      clearInterval(timer);
      nextQuestion();
    }
  }, 1000);
}

function showQuestion() {
  clearInterval(timer);
  startTimer();
  let question = questions[currentQuestionIndex];
  questionText.textContent = question.question;
  questionCount.textContent = `${currentQuestionIndex + 1}/25`;
  answerButtons.innerHTML = "";
  question.answers.forEach((answer, index) => {
    let button = document.createElement("button");
    button.textContent = answer;
    button.addEventListener("click", () => checkAnswer(index));
    answerButtons.appendChild(button);
  });
}

function checkAnswer(index) {
  clearInterval(timer);
  let correctIndex = questions[currentQuestionIndex].correct;
  let buttons = answerButtons.querySelectorAll("button");
  buttons[index].classList.add(index === correctIndex ? "correct" : "wrong");
  if (index === correctIndex) {
    score++;
    correctSound.play();
  } else {
    wrongSound.play();
  }
  nextBtn.classList.remove("hidden");
}

function nextQuestion() {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
  nextBtn.classList.add("hidden");
}

function showResult() {
  quizContainer.classList.add("hidden");
  resultScreen.classList.remove("hidden");
  let percentage = (score / 25) * 100;
  progress.style.width = `${percentage}%`;
  resultMessage.textContent = `You scored ${score}/25!`;
  localStorage.setItem(
    "highScore",
    Math.max(score, localStorage.getItem("highScore") || 0)
  );
  highScoreDisplay.textContent = localStorage.getItem("highScore");
}

startBtn.addEventListener("click", startQuiz);
nextBtn.addEventListener("click", nextQuestion);
retryBtn.addEventListener("click", () => {
  resultScreen.classList.add("hidden");
  startScreen.classList.remove("hidden");
});
