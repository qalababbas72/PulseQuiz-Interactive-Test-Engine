
"use strict";


/* =========================================
   1. SHARED WEBSITE FUNCTIONALITY
========================================= */

// Update the footer year.
const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


// Mobile navigation.
const menuToggle = document.getElementById("menu-toggle");
const primaryNav = document.getElementById("primary-nav");

if (menuToggle && primaryNav) {

    menuToggle.addEventListener("click", () => {

        const isOpen = primaryNav.classList.toggle("open");

        menuToggle.setAttribute("aria-expanded", String(isOpen));

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation" : "Open navigation"
        );

    });


    // Close the mobile menu after selecting a link.
    const navLinks = primaryNav.querySelectorAll("a");

    navLinks.forEach(link => {

        link.addEventListener("click", () => {

            primaryNav.classList.remove("open");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.setAttribute("aria-label", "Open navigation");

        });

    });

}


/* =========================================
   2. BROWSER SCORE STORAGE
========================================= */

const STORAGE_KEY = "pulseQuizStats";


function getStoredStats() {

    const defaultStats = {
        completedQuizzes: 0,
        bestScore: 0
    };

    try {

        const storedData = localStorage.getItem(STORAGE_KEY);

        if (!storedData) {
            return defaultStats;
        }

        const parsedData = JSON.parse(storedData);

        return {
            completedQuizzes:
                Number.isFinite(parsedData.completedQuizzes)
                    ? parsedData.completedQuizzes
                    : 0,

            bestScore:
                Number.isFinite(parsedData.bestScore)
                    ? parsedData.bestScore
                    : 0
        };

    } catch (error) {

        console.warn("Could not read saved quiz statistics:", error);

        return defaultStats;

    }

}


function saveQuizStats(percentage) {

    try {

        const stats = getStoredStats();

        stats.completedQuizzes += 1;

        stats.bestScore = Math.max(
            stats.bestScore,
            percentage
        );

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(stats)
        );

    } catch (error) {

        console.warn("Could not save quiz statistics:", error);

    }

}


function displayHomeStats() {

    const completedElement =
        document.getElementById("completed-quizzes");

    const bestScoreElement =
        document.getElementById("best-score");

    if (!completedElement || !bestScoreElement) {
        return;
    }

    const stats = getStoredStats();

    completedElement.textContent = stats.completedQuizzes;

    bestScoreElement.textContent = `${stats.bestScore}%`;

}


// Display saved statistics on the homepage.
displayHomeStats();


/* =========================================
   3. QUESTION BANK
========================================= */

const questionBank = [

    // =====================================
    // HTML - EASY
    // =====================================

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
        explanation:
            "HTML stands for Hyper Text Markup Language. It defines the structure of web pages."
    },

    {
        category: "HTML",
        difficulty: "Easy",
        question: "Which HTML tag is used to create a paragraph?",
        options: [
            "<h1>",
            "<p>",
            "<div>",
            "<br>"
        ],
        answer: 1,
        explanation:
            "The <p> element is used to create a paragraph."
    },


    // =====================================
    // HTML - MEDIUM
    // =====================================

    {
        category: "HTML",
        difficulty: "Medium",
        question: "Which element is used to create a dropdown list?",
        options: [
            "<input>",
            "<option>",
            "<select>",
            "<textarea>"
        ],
        answer: 2,
        explanation:
            "The <select> element creates a dropdown list. Its choices are usually defined with <option> elements."
    },

    {
        category: "HTML",
        difficulty: "Medium",
        question: "Which attribute connects a label to an input element?",
        options: [
            "name",
            "value",
            "for",
            "class"
        ],
        answer: 2,
        explanation:
            "The label's for attribute should match the input element's id."
    },


    // =====================================
    // HTML - HARD
    // =====================================

    {
        category: "HTML",
        difficulty: "Hard",
        question: "Which HTML element represents the main content of a page?",
        options: [
            "<section>",
            "<main>",
            "<footer>",
            "<aside>"
        ],
        answer: 1,
        explanation:
            "The <main> element represents the dominant content of the document body."
    },

    {
        category: "HTML",
        difficulty: "Hard",
        question: "What does the defer attribute do on an external script?",
        options: [
            "It stops the script from loading.",
            "It runs the script before HTML parsing.",
            "It runs the script after HTML parsing has completed.",
            "It converts JavaScript into CSS."
        ],
        answer: 2,
        explanation:
            "A deferred external script downloads while HTML is being parsed and executes after parsing finishes."
    },


    // =====================================
    // CSS - EASY
    // =====================================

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
        explanation:
            "CSS stands for Cascading Style Sheets. It controls the presentation of HTML documents."
    },

    {
        category: "CSS",
        difficulty: "Easy",
        question: "Which CSS property changes the text color?",
        options: [
            "background-color",
            "font-style",
            "color",
            "text-size"
        ],
        answer: 2,
        explanation:
            "The color property sets the foreground color of text."
    },


    // =====================================
    // CSS - MEDIUM
    // =====================================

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
        explanation:
            "Padding creates space between an element's content and its border."
    },

    {
        category: "CSS",
        difficulty: "Medium",
        question: "Which CSS declaration creates a flex container?",
        options: [
            "position: flex;",
            "display: flex;",
            "flex: display;",
            "align: flex;"
        ],
        answer: 1,
        explanation:
            "The display: flex declaration enables the Flexbox layout on an element."
    },


    // =====================================
    // CSS - HARD
    // =====================================

    {
        category: "CSS",
        difficulty: "Hard",
        question: "Which selector normally has the highest specificity?",
        options: [
            "Element selector",
            "Class selector",
            "ID selector",
            "Universal selector"
        ],
        answer: 2,
        explanation:
            "An ID selector has higher specificity than a class selector or an element selector."
    },

    {
        category: "CSS",
        difficulty: "Hard",
        question: "What does box-sizing: border-box do?",
        options: [
            "It removes the border.",
            "It includes padding and border in the declared width and height.",
            "It adds margin inside an element.",
            "It changes an element into a flex container."
        ],
        answer: 1,
        explanation:
            "With border-box, an element's declared width and height include its content, padding and border."
    },


    // =====================================
    // JAVASCRIPT - EASY
    // =====================================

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
        explanation:
            "let declares a variable that is scoped to its surrounding block."
    },

    {
        category: "JavaScript",
        difficulty: "Easy",
        question: "Which symbol is used for a single-line comment?",
        options: [
            "<!-- -->",
            "/* */",
            "//",
            "#"
        ],
        answer: 2,
        explanation:
            "Two forward slashes (//) begin a single-line JavaScript comment."
    },


    // =====================================
    // JAVASCRIPT - MEDIUM
    // =====================================

    {
        category: "JavaScript",
        difficulty: "Medium",
        question: "Which array method adds an element to the end of an array?",
        options: [
            "pop()",
            "push()",
            "shift()",
            "unshift()"
        ],
        answer: 1,
        explanation:
            "push() adds one or more elements to the end of an array."
    },

    {
        category: "JavaScript",
        difficulty: "Medium",
        question: "Which method creates a new array by transforming elements?",
        options: [
            "forEach()",
            "map()",
            "pop()",
            "shift()"
        ],
        answer: 1,
        explanation:
            "map() calls a callback for each array element and returns a new array of the callback results."
    },


    // =====================================
    // JAVASCRIPT - HARD
    // =====================================

    {
        category: "JavaScript",
        difficulty: "Hard",
        question: 'What is the result of "5" === 5?',
        options: [
            "true",
            "false",
            "undefined",
            "null"
        ],
        answer: 1,
        explanation:
            "Strict equality checks both value and type. A string and a number are different types."
    },

    {
        category: "JavaScript",
        difficulty: "Hard",
        question: "Which statement about a JavaScript closure is correct?",
        options: [
            "It deletes all local variables.",
            "It allows a function to remember variables from its outer scope.",
            "It converts an array into an object.",
            "It stops a function from returning a value."
        ],
        answer: 1,
        explanation:
            "A closure allows a function to access variables from its lexical outer scope, even after that outer function has finished executing."
    }

];


/* =========================================
   4. QUIZ PAGE INITIALIZATION
========================================= */

// These elements exist only on quiz.html.
// This prevents quiz code from breaking the homepage.

const setupContainer = document.getElementById("setup-container");
const quizContainer = document.getElementById("quiz-container");
const resultContainer = document.getElementById("result-container");


if (setupContainer && quizContainer && resultContainer) {


    /* =====================================
       5. DOM ELEMENTS
    ===================================== */

    const categorySelect =
        document.getElementById("category-select");

    const difficultySelect =
        document.getElementById("difficulty-select");

    const shuffleCheckbox =
        document.getElementById("shuffle-checkbox");

    const startQuizBtn =
        document.getElementById("start-quiz-btn");

    const setupError =
        document.getElementById("setup-error");


    const categoryLabel =
        document.getElementById("quiz-category-label");

    const difficultyLabel =
        document.getElementById("quiz-difficulty-label");

    const questionText =
        document.getElementById("question-text");

    const answerList =
        document.getElementById("answer-list");


    const questionCounter =
        document.getElementById("question-counter");

    const progressPercent =
        document.getElementById("progress-percent");

    const progressTrack =
        document.getElementById("progress-track");

    const progressFill =
        document.getElementById("progress-fill");


    const previousBtn =
        document.getElementById("previous-btn");

    const nextBtn =
        document.getElementById("next-btn");

    const submitBtn =
        document.getElementById("submit-btn");


    const timerDisplay =
        document.getElementById("timer");

    const timerBox =
        document.querySelector(".timer-box");


    const scoreDisplay =
        document.getElementById("score");

    const resultMessage =
        document.getElementById("result-message");

    const resultSummary =
        document.getElementById("result-summary");

    const correctCount =
        document.getElementById("correct-count");

    const incorrectCount =
        document.getElementById("incorrect-count");

    const percentageDisplay =
        document.getElementById("percentage");

    const reviewList =
        document.getElementById("review-list");


    const retakeBtn =
        document.getElementById("retake-btn");

    const changeSettingsBtn =
        document.getElementById("change-settings-btn");


    /* =====================================
       6. QUIZ VARIABLES
    ===================================== */

    let currentQuestions = [];

    let currentQuestionIndex = 0;

    let userAnswers = [];

    let timeLeft = 300;

    let timerInterval = null;

    let quizSubmitted = false;


    /* =====================================
       7. SHUFFLE FUNCTION
    ===================================== */

    function shuffleArray(array) {

        const shuffled = [...array];

        for (let i = shuffled.length - 1; i > 0; i--) {

            const randomIndex =
                Math.floor(Math.random() * (i + 1));

            [
                shuffled[i],
                shuffled[randomIndex]
            ] = [
                shuffled[randomIndex],
                shuffled[i]
            ];

        }

        return shuffled;

    }


    /* =====================================
       8. START QUIZ
    ===================================== */

    function startQuiz() {

        // Clear any previous countdown.
        clearInterval(timerInterval);

        const selectedCategory = categorySelect.value;

        const selectedDifficulty = difficultySelect.value;


        // Filter the question bank.
        let filteredQuestions = questionBank.filter(question => {

            const categoryMatches =
                selectedCategory === "all" ||
                question.category === selectedCategory;

            const difficultyMatches =
                selectedDifficulty === "all" ||
                question.difficulty === selectedDifficulty;

            return categoryMatches && difficultyMatches;

        });


        // Handle an empty question selection.
        if (filteredQuestions.length === 0) {

            setupError.textContent =
                "No questions are available for this selection.";

            return;

        }


        setupError.textContent = "";


        // Shuffle questions if the option is enabled.
        if (shuffleCheckbox.checked) {

            filteredQuestions = shuffleArray(filteredQuestions);

        }


        currentQuestions = filteredQuestions;

        currentQuestionIndex = 0;

        userAnswers = new Array(currentQuestions.length).fill(null);

        timeLeft = 300;

        quizSubmitted = false;


        // Reset timer appearance.
        timerBox.classList.remove("warning");


        // Update category and difficulty labels.
        categoryLabel.textContent =
            selectedCategory === "all"
                ? "All Categories"
                : selectedCategory;

        difficultyLabel.textContent =
            selectedDifficulty === "all"
                ? "Difficulty: All Levels"
                : `Difficulty: ${selectedDifficulty}`;


        // Show the quiz.
        setupContainer.hidden = true;

        quizContainer.hidden = false;

        resultContainer.hidden = true;


        // Display first question and start countdown.
        showQuestion();

        startTimer();

    }


    /* =====================================
       9. DISPLAY QUESTION
    ===================================== */

    function showQuestion() {

        const question =
            currentQuestions[currentQuestionIndex];


        // Question text.
        questionText.textContent = question.question;


        // Question counter.
        questionCounter.textContent =
            `Question ${currentQuestionIndex + 1} of ${currentQuestions.length}`;


        // Count answered questions.
        const answeredCount =
            userAnswers.filter(answer => answer !== null).length;


        progressPercent.textContent =
            `${answeredCount}/${currentQuestions.length} answered`;


        // Calculate progress percentage.
        const progress =
            (answeredCount / currentQuestions.length) * 100;

        progressFill.style.width = `${progress}%`;

        progressTrack.setAttribute(
            "aria-valuenow",
            String(Math.round(progress))
        );


        // Clear old answer buttons.
        answerList.innerHTML = "";


        // Create answer buttons.
        question.options.forEach((option, index) => {

            const button = document.createElement("button");

            button.type = "button";

            button.className = "answer-option";


            // Show selected option.
            const isSelected =
                userAnswers[currentQuestionIndex] === index;

            if (isSelected) {

                button.classList.add("selected");

            }

            button.setAttribute(
                "aria-pressed",
                String(isSelected)
            );


            // Option letter.
            const letter = document.createElement("span");

            letter.className = "option-letter";

            letter.textContent =
                String.fromCharCode(65 + index);


            // Option text.
            const text = document.createElement("span");

            text.className = "option-text";

            text.textContent = option;


            button.appendChild(letter);

            button.appendChild(text);


            // Save selected answer.
            button.addEventListener("click", () => {

                selectAnswer(index);

            });


            answerList.appendChild(button);

        });


        // Previous button.
        previousBtn.disabled =
            currentQuestionIndex === 0;


        // Show Next or Submit depending on position.
        const isLastQuestion =
            currentQuestionIndex === currentQuestions.length - 1;

        nextBtn.hidden = isLastQuestion;

        submitBtn.hidden = !isLastQuestion;

    }


    /* =====================================
       10. SELECT ANSWER
    ===================================== */

    function selectAnswer(selectedIndex) {

        if (quizSubmitted) {
            return;
        }

        userAnswers[currentQuestionIndex] = selectedIndex;

        // Refresh selected styling and progress.
        showQuestion();

    }


    /* =====================================
       11. PREVIOUS QUESTION
    ===================================== */

    previousBtn.addEventListener("click", () => {

        if (currentQuestionIndex > 0 && !quizSubmitted) {

            currentQuestionIndex--;

            showQuestion();

        }

    });


    /* =====================================
       12. NEXT QUESTION
    ===================================== */

    nextBtn.addEventListener("click", () => {

        if (
            currentQuestionIndex < currentQuestions.length - 1 &&
            !quizSubmitted
        ) {

            currentQuestionIndex++;

            showQuestion();

        }

    });


    /* =====================================
       13. TIMER
    ===================================== */

    function updateTimerDisplay() {

        const minutes = Math.floor(timeLeft / 60);

        const seconds = timeLeft % 60;


        timerDisplay.textContent =
            `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;


        // Warn the user when one minute remains.
        if (timeLeft <= 60) {

            timerBox.classList.add("warning");

        } else {

            timerBox.classList.remove("warning");

        }

    }


    function startTimer() {

        clearInterval(timerInterval);

        updateTimerDisplay();


        timerInterval = window.setInterval(() => {

            timeLeft--;

            updateTimerDisplay();


            if (timeLeft <= 0) {

                timeLeft = 0;

                updateTimerDisplay();

                clearInterval(timerInterval);

                finishQuiz(true);

            }

        }, 1000);

    }


    /* =====================================
       14. SUBMIT QUIZ
    ===================================== */

    submitBtn.addEventListener("click", () => {

        const unansweredCount =
            userAnswers.filter(answer => answer === null).length;


        // Ask for confirmation if answers are missing.
        if (unansweredCount > 0) {

            const confirmed = window.confirm(
                `You have ${unansweredCount} unanswered question(s). Submit anyway?`
            );

            if (!confirmed) {
                return;
            }

        }

        finishQuiz(false);

    });


    /* =====================================
       15. FINISH QUIZ AND CALCULATE SCORE
    ===================================== */

    function finishQuiz(timeExpired = false) {

        // Prevent multiple submissions.
        if (quizSubmitted) {
            return;
        }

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

        const percentage =
            Math.round((correct / total) * 100);


        // Save statistics in this browser.
        saveQuizStats(percentage);


        // Update homepage statistics when possible.
        displayHomeStats();


        // Hide question view and show results.
        quizContainer.hidden = true;

        resultContainer.hidden = false;


        // Display score.
        scoreDisplay.textContent = `${correct}/${total}`;

        correctCount.textContent = correct;

        incorrectCount.textContent = incorrect;

        percentageDisplay.textContent = `${percentage}%`;


        // Result message.
        if (percentage >= 80) {

            resultMessage.textContent = "Excellent work! 🎉";

        } else if (percentage >= 50) {

            resultMessage.textContent =
                "Good effort! Keep practicing. 👍";

        } else {

            resultMessage.textContent =
                "Keep learning. You can improve! 💪";

        }


        // Additional result information.
        resultSummary.textContent =
            `You answered ${correct} out of ${total} questions correctly. ` +
            `${incorrect} question(s) were incorrect or unanswered.`;


        if (timeExpired) {

            resultMessage.textContent += " Time is up!";

        }


        // Generate detailed answer review.
        showReview();


        // Bring results into view.
        resultContainer.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    }


    /* =====================================
       16. ANSWER REVIEW
    ===================================== */

    function showReview() {

        reviewList.innerHTML = "";


        currentQuestions.forEach((question, index) => {

            const selectedAnswer = userAnswers[index];

            const isCorrect =
                selectedAnswer === question.answer;


            // Main review card.
            const reviewItem = document.createElement("article");

            reviewItem.className = "review-item";


            // Status badge.
            const badge = document.createElement("span");

            badge.className =
                isCorrect
                    ? "review-badge correct"
                    : "review-badge incorrect";

            badge.textContent =
                isCorrect
                    ? "Correct"
                    : selectedAnswer === null
                        ? "Not Answered"
                        : "Incorrect";


            // Question.
            const title = document.createElement("h3");

            title.textContent =
                `${index + 1}. ${question.question}`;


            // Answer information.
            const meta = document.createElement("div");

            meta.className = "review-meta";


            const userAnswer = document.createElement("p");

            if (selectedAnswer === null) {

                userAnswer.textContent =
                    "Your answer: Not answered";

            } else {

                userAnswer.textContent =
                    `Your answer: ${question.options[selectedAnswer]}`;

            }


            userAnswer.classList.add(
                isCorrect
                    ? "review-correct"
                    : "review-incorrect"
            );


            const correctAnswer = document.createElement("p");

            correctAnswer.textContent =
                `Correct answer: ${question.options[question.answer]}`;

            correctAnswer.classList.add("review-correct");


            // Explanation.
            const explanation = document.createElement("p");

            explanation.className = "review-explanation";

            explanation.textContent =
                `Explanation: ${question.explanation}`;


            // Assemble review item.
            meta.appendChild(userAnswer);

            meta.appendChild(correctAnswer);

            reviewItem.appendChild(badge);

            reviewItem.appendChild(title);

            reviewItem.appendChild(meta);

            reviewItem.appendChild(explanation);


            reviewList.appendChild(reviewItem);

        });

    }


    /* =====================================
       17. RETAKE QUIZ
    ===================================== */

    retakeBtn.addEventListener("click", () => {

        // Reuse the same category and difficulty settings.
        startQuiz();

    });


    /* =====================================
       18. CHANGE SETTINGS
    ===================================== */

    changeSettingsBtn.addEventListener("click", () => {

        clearInterval(timerInterval);

        quizSubmitted = true;

        resultContainer.hidden = true;

        quizContainer.hidden = true;

        setupContainer.hidden = false;

        setupError.textContent = "";

        setupContainer.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    });


    /* =====================================
       19. START BUTTON AND SETUP VALIDATION
    ===================================== */

    startQuizBtn.addEventListener("click", startQuiz);


    categorySelect.addEventListener("change", () => {

        setupError.textContent = "";

    });


    difficultySelect.addEventListener("change", () => {

        setupError.textContent = "";

    });


    /* =====================================
       20. CATEGORY LINK SUPPORT
    ===================================== */

    // Homepage category cards can open a preselected quiz.
    const urlParameters =
        new URLSearchParams(window.location.search);

    const requestedCategory =
        urlParameters.get("category");

    const validCategories = [
        "HTML",
        "CSS",
        "JavaScript"
    ];

    if (validCategories.includes(requestedCategory)) {

        categorySelect.value = requestedCategory;

    }

}
