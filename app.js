
// =====================================
// PULSEQUIZ - MODULE 2
// CORE LOGIC AND DATA
// =====================================


// 1. MOBILE NAVIGATION

const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector(".primary-nav");

if (menuToggle && primaryNav) {

    menuToggle.addEventListener("click", function () {

        const isOpen = primaryNav.classList.toggle("open");

        menuToggle.setAttribute("aria-expanded", String(isOpen));

    });

    primaryNav.querySelectorAll("a").forEach(function (link) {

        link.addEventListener("click", function () {
            primaryNav.classList.remove("open");
            menuToggle.setAttribute("aria-expanded", "false");
        });

    });

}


// 2. COPYRIGHT YEAR

const yearElement = document.querySelector("#year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


// =====================================
// 3. QUESTION BANK
// =====================================

const questions = [

    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Transfer Machine Language",
            "Home Tool Markup Language",
            "Hyperlink Text Management Language"
        ],
        answer: 0
    },

    {
        question: "Which HTML tag creates a hyperlink?",
        options: [
            "<link>",
            "<a>",
            "<href>",
            "<url>"
        ],
        answer: 1
    },

    {
        question: "Which CSS property changes text color?",
        options: [
            "font-style",
            "background-color",
            "color",
            "text-size"
        ],
        answer: 2
    },

    {
        question: "Which CSS property controls space outside an element?",
        options: [
            "padding",
            "margin",
            "border",
            "spacing"
        ],
        answer: 1
    },

    {
        question: "Which language adds interactivity to web pages?",
        options: [
            "HTML",
            "CSS",
            "JavaScript",
            "SQL"
        ],
        answer: 2
    },

    {
        question: "Which keyword declares a block-scoped variable in JavaScript?",
        options: [
            "var",
            "let",
            "define",
            "dim"
        ],
        answer: 1
    },

    {
        question: "Which symbol is used for a single-line JavaScript comment?",
        options: [
            "<!-- -->",
            "##",
            "//",
            "**"
        ],
        answer: 2
    },

    {
        question: "Which HTML element displays an image?",
        options: [
            "<image>",
            "<picture>",
            "<img>",
            "<src>"
        ],
        answer: 2
    },

    {
        question: "Which CSS selector targets an element with id='header'?",
        options: [
            ".header",
            "#header",
            "header*",
            "@header"
        ],
        answer: 1
    },

    {
        question: "Which method displays a message in the browser console?",
        options: [
            "console.log()",
            "print()",
            "message()",
            "display()"
        ],
        answer: 0
    }

];


// =====================================
// 4. QUIZ VARIABLES
// =====================================

let currentQuestion = 0;

let userAnswers = new Array(questions.length).fill(null);

let timeLeft = 600;

let timerInterval = null;

let quizFinished = false;


// =====================================
// 5. HTML ELEMENTS
// =====================================

const quizContainer = document.querySelector("#quiz-container");

const resultContainer = document.querySelector("#result-container");

const questionText = document.querySelector("#question-text");

const answerList = document.querySelector("#answer-list");

const questionCount = document.querySelector("#question-count");

const answeredCount = document.querySelector("#answered-count");

const progressFill = document.querySelector("#progress-fill");

const timerDisplay = document.querySelector("#timer");

const previousBtn = document.querySelector("#previous-btn");

const nextBtn = document.querySelector("#next-btn");

const submitBtn = document.querySelector("#submit-btn");

const retakeBtn = document.querySelector("#retake-btn");


// =====================================
// 6. DISPLAY QUESTION
// =====================================

function displayQuestion() {

    if (!quizContainer || !questionText || !answerList) {
        return;
    }

    const question = questions[currentQuestion];

    questionCount.textContent =
        `Question ${currentQuestion + 1} of ${questions.length}`;

    questionText.textContent = question.question;

    answerList.innerHTML = "";

    question.options.forEach(function (option, index) {

        const button = document.createElement("button");

        button.type = "button";

        button.className = "answer-option";

        if (userAnswers[currentQuestion] === index) {
            button.classList.add("selected");
        }

        const letter = document.createElement("span");

        letter.className = "option-letter";

        letter.textContent = String.fromCharCode(65 + index);

        const text = document.createElement("span");

        text.className = "option-text";

        text.textContent = option;

        const radio = document.createElement("span");

        radio.className = "option-radio";

        button.appendChild(letter);

        button.appendChild(text);

        button.appendChild(radio);

        button.addEventListener("click", function () {
            selectAnswer(index);
        });

        answerList.appendChild(button);

    });

    updateProgress();

    updateNavigation();

}


// =====================================
// 7. SELECT ANSWER
// =====================================

function selectAnswer(index) {

    userAnswers[currentQuestion] = index;

    displayQuestion();

}


// =====================================
// 8. UPDATE PROGRESS
// =====================================

function updateProgress() {

    const answered = userAnswers.filter(function (answer) {
        return answer !== null;
    }).length;

    answeredCount.textContent = `${answered} answered`;

    const progress =
        ((currentQuestion + 1) / questions.length) * 100;

    progressFill.style.width = `${progress}%`;

}


// =====================================
// 9. NAVIGATION
// =====================================

function updateNavigation() {

    previousBtn.disabled = currentQuestion === 0;

    if (currentQuestion === questions.length - 1) {

        nextBtn.hidden = true;

        submitBtn.hidden = false;

    } else {

        nextBtn.hidden = false;

        submitBtn.hidden = true;

    }

}


if (previousBtn) {

    previousBtn.addEventListener("click", function () {

        if (currentQuestion > 0) {

            currentQuestion--;

            displayQuestion();

        }

    });

}


if (nextBtn) {

    nextBtn.addEventListener("click", function () {

        if (currentQuestion < questions.length - 1) {

            currentQuestion++;

            displayQuestion();

        }

    });

}


// =====================================
// 10. TIMER
// =====================================

function updateTimer() {

    const minutes = Math.floor(timeLeft / 60);

    const seconds = timeLeft % 60;

    timerDisplay.textContent =
        `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;

    if (timeLeft <= 60) {
        timerDisplay.classList.add("timer-warning");
    }

    if (timeLeft <= 0) {

        clearInterval(timerInterval);

        finishQuiz();

        return;

    }

    timeLeft--;

}


function startTimer() {

    updateTimer();

    timerInterval = setInterval(updateTimer, 1000);

}


// =====================================
// 11. CALCULATE SCORE
// =====================================

function calculateScore() {

    let correct = 0;

    questions.forEach(function (question, index) {

        if (userAnswers[index] === question.answer) {

            correct++;

        }

    });

    return correct;

}


// =====================================
// 12. FINISH QUIZ
// =====================================

function finishQuiz() {

    if (quizFinished || !quizContainer || !resultContainer) {
        return;
    }

    quizFinished = true;

    clearInterval(timerInterval);

    const correct = calculateScore();

    const incorrect = questions.length - correct;

    const percentage = Math.round(
        (correct / questions.length) * 100
    );

    quizContainer.hidden = true;

    resultContainer.hidden = false;

    document.querySelector("#score").textContent =
        `${correct}/${questions.length}`;

    document.querySelector("#correct-count").textContent = correct;

    document.querySelector("#incorrect-count").textContent = incorrect;

    document.querySelector("#percentage").textContent =
        `${percentage}%`;

    const resultMessage = document.querySelector("#result-message");

    if (percentage >= 80) {

        resultMessage.textContent =
            "Excellent! You have great knowledge.";

    } else if (percentage >= 50) {

        resultMessage.textContent =
            "Good effort! Keep practicing.";

    } else {

        resultMessage.textContent =
            "Keep learning. You can improve!";

    }

    showAnswerReview();

}


// =====================================
// 13. ANSWER REVIEW
// =====================================

function showAnswerReview() {

    const reviewList = document.querySelector("#review-list");

    reviewList.innerHTML = "";

    questions.forEach(function (question, index) {

        const userAnswer = userAnswers[index];

        const isCorrect = userAnswer === question.answer;

        const reviewItem = document.createElement("div");

        reviewItem.className = "review-item";

        const heading = document.createElement("h3");

        heading.textContent =
            `${index + 1}. ${question.question}`;

        const yourAnswer = document.createElement("p");

        yourAnswer.textContent = userAnswer === null
            ? "Your answer: Not answered"
            : `Your answer: ${question.options[userAnswer]}`;

        const correctAnswer = document.createElement("p");

        correctAnswer.textContent =
            `Correct answer: ${question.options[question.answer]}`;

        const status = document.createElement("span");

        status.className = isCorrect
            ? "review-status correct"
            : "review-status incorrect";

        status.textContent = isCorrect
            ? "Correct"
            : "Incorrect";

        reviewItem.appendChild(heading);

        reviewItem.appendChild(yourAnswer);

        reviewItem.appendChild(correctAnswer);

        reviewItem.appendChild(status);

        reviewList.appendChild(reviewItem);

    });

}


// =====================================
// 14. SUBMIT QUIZ
// =====================================

if (submitBtn) {

    submitBtn.addEventListener("click", function () {

        const unanswered = userAnswers.filter(function (answer) {
            return answer === null;
        }).length;

        if (unanswered > 0) {

            const confirmSubmit = confirm(
                `You have ${unanswered} unanswered questions. Submit anyway?`
            );

            if (!confirmSubmit) {
                return;
            }

        }

        finishQuiz();

    });

}


// =====================================
// 15. RETAKE QUIZ
// =====================================

if (retakeBtn) {

    retakeBtn.addEventListener("click", function () {

        currentQuestion = 0;

        userAnswers = new Array(questions.length).fill(null);

        timeLeft = 600;

        quizFinished = false;

        resultContainer.hidden = true;

        quizContainer.hidden = false;

        timerDisplay.classList.remove("timer-warning");

        displayQuestion();

        clearInterval(timerInterval);

        startTimer();

    });

}


// =====================================
// 16. START QUIZ
// =====================================

if (quizContainer && resultContainer) {

    displayQuestion();

    startTimer();

}
