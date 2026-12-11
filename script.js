
/* CYBERSHIELD INTERACTIONS */

document.addEventListener("DOMContentLoaded", () => {

    // Welcome message
    console.log("Welcome to CyberShield!");
    console.log("Learn. Protect. Stay Safe.");

    // Reveal feature cards when scrolling
    const cards = document.querySelectorAll(".feature-card");

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }
        });
    }, {
        threshold: 0.2
    });

    cards.forEach(card => {
        observer.observe(card);
    });

    // Stay Safe button message
    const safeButton = document.querySelector(".safe-btn");

    safeButton.addEventListener("click", () => {
        alert("Stay alert! Never share your passwords or OTPs.");
    });

});

/* CYBERSHIELD QUIZ */

const quizQuestions = [
    {
        question: "What should you do if you receive a suspicious link?",
        answers: [
            "Click it immediately",
            "Share it with friends",
            "Avoid clicking and verify the sender",
            "Enter your password"
        ],
        correct: 2
    },
    {
        question: "Should you share your OTP with someone claiming to be a bank official?",
        answers: [
            "Yes, if they ask politely",
            "No, never share your OTP",
            "Only at night",
            "Yes, if they know your name"
        ],
        correct: 1
    },
    {
        question: "Which is the safest password practice?",
        answers: [
            "Use 123456",
            "Use your birthday",
            "Use the same password everywhere",
            "Use unique and strong passwords"
        ],
        correct: 3
    },
    {
        question: "What is phishing?",
        answers: [
            "A method of online fraud using fake messages or websites",
            "A computer game",
            "A software update",
            "A safe banking method"
        ],
        correct: 0
    },
    {
        question: "Which number is India's cyber financial fraud helpline?",
        answers: [
            "100",
            "101",
            "1930",
            "108"
        ],
        correct: 2
    }
];

let currentQuestion = 0;
let score = 0;
let answered = false;

const questionElement = document.getElementById("question");
const answersElement = document.getElementById("answers");
const feedbackElement = document.getElementById("feedback");
const nextButton = document.getElementById("next-btn");
const restartButton = document.getElementById("restart-btn");
const countElement = document.getElementById("question-count");
const scoreElement = document.getElementById("score-display");
const progressElement = document.getElementById("progress");
const resultElement = document.getElementById("result");

function loadQuestion() {

    answered = false;

    const q = quizQuestions[currentQuestion];

    countElement.textContent =
        `Question ${currentQuestion + 1} of ${quizQuestions.length}`;

    scoreElement.textContent = `Score: ${score}`;

    progressElement.style.width =
        `${(currentQuestion / quizQuestions.length) * 100}%`;

    questionElement.textContent = q.question;

    answersElement.innerHTML = "";
    feedbackElement.textContent = "";
    nextButton.disabled = true;
    nextButton.hidden = false;
    restartButton.hidden = true;
    resultElement.textContent = "";

    q.answers.forEach((answer, index) => {

        const button = document.createElement("button");

        button.textContent = answer;
        button.className = "answer-btn";

        button.addEventListener("click", () => {
            checkAnswer(index, button);
        });

        answersElement.appendChild(button);
    });
}

function checkAnswer(index, selectedButton) {

    if (answered) return;

    answered = true;

    const q = quizQuestions[currentQuestion];
    const buttons = answersElement.querySelectorAll(".answer-btn");

    buttons.forEach(button => {
        button.disabled = true;
    });

    if (index === q.correct) {

        score++;

        selectedButton.classList.add("correct");

        feedbackElement.textContent =
            "Correct! Great job staying cyber-aware.";

    } else {

        selectedButton.classList.add("wrong");

        buttons[q.correct].classList.add("correct");

        feedbackElement.textContent =
            "Incorrect. The highlighted answer is correct.";
    }

    scoreElement.textContent = `Score: ${score}`;

    nextButton.disabled = false;

    if (currentQuestion === quizQuestions.length - 1) {
        nextButton.textContent = "View Results →";
    }
}

nextButton.addEventListener("click", () => {

    if (!answered) return;

    currentQuestion++;

    if (currentQuestion < quizQuestions.length) {

        loadQuestion();

    } else {

        showResults();
    }
});

function showResults() {

    questionElement.textContent = "Quiz Completed!";

    answersElement.innerHTML = "";

    feedbackElement.textContent = "";

    nextButton.hidden = true;

    progressElement.style.width = "100%";

    resultElement.textContent =
        `Your Score: ${score} / ${quizQuestions.length}`;

    if (score === quizQuestions.length) {
        resultElement.textContent += " 🏆 Excellent!";
    } else if (score >= 3) {
        resultElement.textContent += " Great work! Keep learning.";
    } else {
        resultElement.textContent += " Keep practicing cyber safety!";
    }

    restartButton.hidden = false;
}

restartButton.addEventListener("click", () => {

    currentQuestion = 0;
    score = 0;

    loadQuestion();
});

loadQuestion();

