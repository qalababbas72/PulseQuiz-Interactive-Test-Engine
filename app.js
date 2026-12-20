
/* =========================================
   1. HOMEPAGE FUNCTIONALITY
========================================= */

// Update footer year
const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


// Mobile navigation
const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector(".primary-nav");

if (menuToggle && primaryNav) {

    menuToggle.addEventListener("click", () => {
        primaryNav.classList.toggle("open");
    });

}


/* =========================================
   2. QUESTION BANK
========================================= */

const questionBank = [

    // HTML - EASY

    {
        category: "HTML",
        difficulty: "Easy",
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyperlinks and Text Markup Language",
            "Home Tool Markup Language"
        ],
        answer: 0,
        explanation: "HTML stands for Hyper Text Markup Language."
    },

    {
        category: "HTML",
        difficulty: "Easy",
        question: "Which tag is used to create a paragraph?",
        options: [
            "<h1>",
            "<p>",
            "<div>",
            "<br>"
        ],
        answer: 1,
        explanation: "The <p> tag is used to create a paragraph."
    },

    {
        category: "HTML",
        difficulty: "Easy",
        question: "Which attribute specifies an image location?",
        options: [
            "href",
            "src",
            "alt",
            "link"
        ],
        answer: 1,
        explanation: "The src attribute specifies the image source."
    },


    // HTML - MEDIUM

    {
        category: "HTML",
        difficulty: "Medium",
        question: "Which HTML element is used to create a dropdown list?",
        options: [
            "<input>",
            "<option>",
            "<select>",
            "<textarea>"
        ],
        answer: 2,
        explanation: "The select element creates a dropdown list."
    },

    {
        category: "HTML",
        difficulty: "Medium",
        question: "Which attribute connects a label to an input?",
        options: [
            "name",
            "value",
            "for",
            "class"
        ],
        answer: 2,
        explanation: "The for attribute matches the input element's id."
    },


    // HTML - HARD

    {
        category: "HTML",
        difficulty: "Hard",
        question: "Which attribute provides alternative text for an image?",
        options: [
            "title",
            "alt",
            "src",
            "description"
        ],
        answer: 1,
        explanation: "The alt attribute provides alternative text for images."
    },


    // CSS - EASY

    {
        category: "CSS",
        difficulty: "Easy",
        question: "What does CSS stand for?",
        options: [
            "Computer Style Sheets",
            "Creative Style System",
            "Cascading Style Sheets",
            "Colorful Style Sheets"
        ],
        answer: 2,
        explanation: "CSS stands for Cascading Style Sheets."
    },

    {
        category: "CSS",
        difficulty: "Easy",
        question: "Which property changes text color?",
        options: [
            "background-color",
            "font-style",
            "color",
            "text-size"
        ],
        answer: 2,
        explanation: "The color property changes text color."
    },


    // CSS - MEDIUM

    {
        category: "CSS",
        difficulty: "Medium",
        question: "Which property controls the space inside an element's border?",
        options: [
            "margin",
            "padding",
            "outline",
            "spacing"
        ],
        answer: 1,
        explanation: "Padding controls the space inside an element's border."
    },

    {
        category: "CSS",
        difficulty: "Medium",
        question: "Which selector targets an element with id='box'?",
        options: [
            ".box",
            "#box",
            "box",
            "*box"
        ],
        answer: 1,
        explanation: "The # symbol selects an element by its ID."
    },


    // CSS - HARD

    {
        category: "CSS",
        difficulty: "Hard",
        question: "Which value makes an element a flex container?",
        options: [
            "position: flex",
            "display: flex",
            "flex: display",
            "align: flex"
        ],
        answer: 1,
        explanation: "display: flex creates a flex container."
    },


    // JAVASCRIPT - EASY

    {
        category: "JavaScript",
        difficulty: "Easy",
        question: "Which keyword declares a block-scoped variable?",
        options: [
            "var",
            "let",
            "define",
            "variable"
        ],
        answer: 1,
        explanation: "let declares a block-scoped variable."
    },

    {
        category: "JavaScript",
        difficulty: "Easy",
        question: "Which symbol is used for single-line comments?",
        options: [
            "<!-- -->",
            "/* */",
            "//",
            "#"
        ],
        answer: 2,
        explanation: "// is used for single-line JavaScript comments."
    },


    // JAVASCRIPT - MEDIUM

    {
        category: "JavaScript",
        difficulty: "Medium",
        question: "Which method adds an element to the end of an array?",
        options: [
            "pop()",
            "push()",
            "shift()",
            "remove()"
        ],
        answer: 1,
        explanation: "push() adds an element to the end of an array."
    },

    {
        category: "JavaScript",
        difficulty: "Medium",
        question: "Which method converts JSON text into a JavaScript object?",
        options: [
            "JSON.stringify()",
            "JSON.parse()",
            "JSON.convert()",
            "JSON.object()"
        ],
        answer: 1,
        explanation: "JSON.parse() converts JSON text into a JavaScript value."
    },


    // JAVASCRIPT - HARD

    {
        category: "JavaScript",
        difficulty: "Hard",
        question: "What does === check in JavaScript?",
        options: [
            "Only value",
            "Only data type",
            "Value and data type",
            "Variable name"
        ],
        answer: 2,
        explanation: "=== checks equality without type conversion."
    },

    {
        category: "JavaScript",
        difficulty: "Hard",
        question: "Which array method creates a new array by transforming elements?",
        options: [
            "forEach()",
            "map()",
            "push()",
            "pop()"
        ],
        answer: 1,
        explanation: "map() creates a new array from the returned values."
    }

];


/* =========================================
   3. DOM ELEMENTS
========================================= */

const setupContainer = document.getElementById("setup-container");
const quizContainer = document.getElementById("quiz-container");
const resultContainer = document.getElementById("result-container");


// Only initialize quiz logic on quiz.html
if (setupContainer && quizContainer && resultContainer) {

    const categorySelect = document.getElementById("category-select");
    const difficultySelect = document.getElementById("difficulty-select");
    const shuffleCheckbox = document.getElementById("shuffle-checkbox");

    const startQuizBtn = document.getElementById("start-quiz-btn");
    const setupError = document.getElementById("setup-error");

    const questionText = document.getElementById("question-text");
    const answerList = document.getElementById("answer-list");

    const questionCounter = document.getElementById("question-counter");
    const progressPercent = document.getElementById("progress-percent");
    const progressFill = document.getElementById("progress-fill");

    const previousBtn = document.getElementById("previous-btn");
    const nextBtn = document.getElementById("next-btn");
    const submitBtn = document.getElementById("submit-btn");

    const timerDisplay = document.getElementById("timer");
    const categoryLabel = document.getElementById("quiz-category-label");

    const scoreDisplay = document.getElementById("score");
    const resultMessage = document.getElementById("result-message");

    const correctCount = document.getElementById("correct-count");
    const incorrectCount = document.getElementById("incorrect-count");
    const percentageDisplay = document.getElementById("percentage");

    const reviewList = document.getElementById("review-list");
    const retakeBtn = document.getElementById("retake-btn");


    /* =========================================
       4. QUIZ VARIABLES
    ========================================= */

    let currentQuestions = [];
    let currentQuestionIndex = 0;

    let userAnswers = [];

    let timeLeft = 300;
    let timerInterval = null;

    let quizSubmitted = false;


    /* =========================================
       5. SHUFFLE FUNCTION
    ========================================= */

    function shuffleArray(array) {

        const shuffled = [...array];

        for (let i = shuffled.length - 1; i > 0; i--) {

            const j = Math.floor(Math.random() * (i + 1));

            [shuffled[i], shuffled[j]] =
            [shuffled[j], shuffled[i]];

        }

        return shuffled;

    }


    /* =========================================
       6. START QUIZ
    ========================================= */

    function startQuiz() {

        const selectedCategory = categorySelect.value;
        const selectedDifficulty = difficultySelect.value;

        let filteredQuestions = questionBank.filter(question => {

            const categoryMatch =
                selectedCategory === "all" ||
                question.category === selectedCategory;

            const difficultyMatch =
                selectedDifficulty === "all" ||
                question.difficulty === selectedDifficulty;

            return categoryMatch && difficultyMatch;

        });


        // Check if questions are available

        if (filteredQuestions.length === 0) {

            setupError.textContent =
                "No questions available for this selection.";

            return;

        }


        setupError.textContent = "";


        // Shuffle if selected

        if (shuffleCheckbox.checked) {
            filteredQuestions = shuffleArray(filteredQuestions);
        }


        currentQuestions = filteredQuestions;

        currentQuestionIndex = 0;

        userAnswers = new Array(currentQuestions.length).fill(null);

        timeLeft = 300;

        quizSubmitted = false;


        // Show quiz page

        setupContainer.hidden = true;
        resultContainer.hidden = true;
        quizContainer.hidden = false;


        // Category label

        categoryLabel.textContent =
            selectedCategory === "all"
                ? "All Categories"
                : selectedCategory;


        showQuestion();

        startTimer();

    }


    /* =========================================
       7. DISPLAY QUESTION
    ========================================= */

    function showQuestion() {

        const question = currentQuestions[currentQuestionIndex];

        questionText.textContent = question.question;


        // Question counter

        questionCounter.textContent =
            `Question ${currentQuestionIndex + 1} of ${currentQuestions.length}`;


        // Progress percentage

        const progress =
            ((currentQuestionIndex + 1) / currentQuestions.length) * 100;

        progressPercent.textContent = `${Math.round(progress)}%`;

        progressFill.style.width = `${progress}%`;


        // Clear old options

        answerList.innerHTML = "";


        // Generate answer buttons

        question.options.forEach((option, index) => {

            const button = document.createElement("button");

            button.type = "button";
            button.className = "answer-option";

            if (userAnswers[currentQuestionIndex] === index) {
                button.classList.add("selected");
            }


            const letter = document.createElement("span");

            letter.className = "option-letter";

            letter.textContent =
                String.fromCharCode(65 + index);


            const text = document.createElement("span");

            text.className = "option-text";

            text.textContent = option;


            button.appendChild(letter);
            button.appendChild(text);


            button.addEventListener("click", () => {
                selectAnswer(index);
            });


            answerList.appendChild(button);

        });


        // Previous button

        previousBtn.disabled = currentQuestionIndex === 0;


        // Next / Submit button

        if (currentQuestionIndex === currentQuestions.length - 1) {

            nextBtn.hidden = true;
            submitBtn.hidden = false;

        } else {

            nextBtn.hidden = false;
            submitBtn.hidden = true;

        }

    }


    /* =========================================
       8. SELECT ANSWER
    ========================================= */

    function selectAnswer(selectedIndex) {

        if (quizSubmitted) return;

        userAnswers[currentQuestionIndex] = selectedIndex;

        showQuestion();

    }


    /* =========================================
       9. PREVIOUS QUESTION
    ========================================= */

    previousBtn.addEventListener("click", () => {

        if (currentQuestionIndex > 0) {

            currentQuestionIndex--;

            showQuestion();

        }

    });


    /* =========================================
       10. NEXT QUESTION
    ========================================= */

    nextBtn.addEventListener("click", () => {

        if (currentQuestionIndex < currentQuestions.length - 1) {

            currentQuestionIndex++;

            showQuestion();

        }

    });


    /* =========================================
       11. TIMER
    ========================================= */

    function startTimer() {

        clearInterval(timerInterval);

        updateTimerDisplay();

        timerInterval = setInterval(() => {

            timeLeft--;

            updateTimerDisplay();


            if (timeLeft <= 0) {

                clearInterval(timerInterval);

                finishQuiz(true);

            }

        }, 1000);

    }


    function updateTimerDisplay() {

        const minutes = Math.floor(timeLeft / 60);

        const seconds = timeLeft % 60;

        timerDisplay.textContent =
            `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;

    }


    /* =========================================
       12. SUBMIT QUIZ
    ========================================= */

    submitBtn.addEventListener("click", () => {

        finishQuiz(false);

    });


    /* =========================================
       13. FINISH QUIZ
    ========================================= */

    function finishQuiz(timeExpired = false) {

        if (quizSubmitted) return;

        quizSubmitted = true;

        clearInterval(timerInterval);


        let correct = 0;

        currentQuestions.forEach((question, index) => {

            if (userAnswers[index] === question.answer) {
                correct++;
            }

        });


        const total = currentQuestions.length;

        const incorrect = total - correct;

        const percentage = Math.round((correct / total) * 100);


        // Display results

        quizContainer.hidden = true;

        resultContainer.hidden = false;


        scoreDisplay.textContent = `${correct}/${total}`;

        correctCount.textContent = correct;

        incorrectCount.textContent = incorrect;

        percentageDisplay.textContent = `${percentage}%`;


        // Result message

        if (percentage >= 80) {

            resultMessage.textContent = "Excellent work! 🎉";

        } else if (percentage >= 50) {

            resultMessage.textContent = "Good effort! Keep practicing. 👍";

        } else {

            resultMessage.textContent = "Keep learning. You can improve! 💪";

        }


        if (timeExpired) {
            resultMessage.textContent += " Time is up!";
        }


        // Display answer review

        showReview();

    }


    /* =========================================
       14. ANSWER REVIEW
    ========================================= */

    function showReview() {

        reviewList.innerHTML = "";


        currentQuestions.forEach((question, index) => {

            const reviewItem = document.createElement("div");

            reviewItem.className = "review-item";


            const title = document.createElement("h3");

            title.textContent =
                `${index + 1}. ${question.question}`;


            const meta = document.createElement("div");

            meta.className = "review-meta";


            const userAnswer = document.createElement("p");

            const correctAnswer = document.createElement("p");


            if (userAnswers[index] === null) {

                userAnswer.textContent = "Your answer: Not answered";

            } else {

                userAnswer.textContent =
                    `Your answer: ${question.options[userAnswers[index]]}`;

            }


            const isCorrect =
                userAnswers[index] === question.answer;


            if (isCorrect) {

                userAnswer.classList.add("review-correct");

            } else {

                userAnswer.classList.add("review-incorrect");

            }


            correctAnswer.textContent =
                `Correct answer: ${question.options[question.answer]}`;

            correctAnswer.classList.add("review-correct");


            const explanation = document.createElement("p");

            explanation.className = "review-explanation";

            explanation.textContent =
                `Explanation: ${question.explanation}`;


            meta.appendChild(userAnswer);

            meta.appendChild(correctAnswer);


            reviewItem.appendChild(title);

            reviewItem.appendChild(meta);

            reviewItem.appendChild(explanation);


            reviewList.appendChild(reviewItem);

        });

    }


    /* =========================================
       15. RETAKE QUIZ
    ========================================= */

    retakeBtn.addEventListener("click", () => {

        clearInterval(timerInterval);

        resultContainer.hidden = true;

        setupContainer.hidden = false;

        quizContainer.hidden = true;

        setupError.textContent = "";

    });


    /* =========================================
       16. START BUTTON
    ========================================= */

    startQuizBtn.addEventListener("click", startQuiz);

}
