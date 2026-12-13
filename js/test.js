
// =================================
// MATEMATICKÝ TEST
// =================================

const questions = [
    {
        category: "LINEÁRNÍ ROVNICE",
        question: "Jaká je hodnota neznámé x?",
        equation: "2x + 4 = 10",
        options: ["x = 2", "x = 3", "x = 4", "x = 5"],
        correct: 1,
        explanation: "Odečteme 4 a vydělíme 2. Výsledek je x = 3."
    },
    {
        category: "LINEÁRNÍ ROVNICE",
        question: "Vyřeš následující rovnici.",
        equation: "3x - 6 = 12",
        options: ["x = 4", "x = 5", "x = 6", "x = 7"],
        correct: 2,
        explanation: "Přičteme 6 a vydělíme 3. Výsledek je x = 6."
    },
    {
        category: "LINEÁRNÍ ROVNICE",
        question: "Jaká je hodnota x?",
        equation: "5x + 5 = 0",
        options: ["x = -1", "x = 1", "x = -5", "x = 5"],
        correct: 0,
        explanation: "Odečteme 5 a vydělíme 5. Výsledek je x = -1."
    },
    {
        category: "LINEÁRNÍ ROVNICE",
        question: "Kolik řešení má tato rovnice?",
        equation: "2x + 3 = 2x + 5",
        options: ["Jedno", "Dvě", "Nekonečně mnoho", "Žádné"],
        correct: 3,
        explanation: "Po odečtení 2x dostaneme 3 = 5. To není možné, rovnice nemá řešení."
    },
    {
        category: "LINEÁRNÍ ROVNICE",
        question: "Jaký je výsledek?",
        equation: "4x - 8 = 2x + 6",
        options: ["x = 5", "x = 6", "x = 7", "x = 8"],
        correct: 2,
        explanation: "Odečteme 2x a přičteme 8. Dostaneme 2x = 14, tedy x = 7."
    },
    {
        category: "KVADRATICKÉ ROVNICE",
        question: "Kolik je diskriminant této rovnice?",
        equation: "x² - 5x + 6 = 0",
        options: ["D = 0", "D = 1", "D = 5", "D = 25"],
        correct: 1,
        explanation: "D = b² - 4ac = 25 - 24 = 1."
    },
    {
        category: "KVADRATICKÉ ROVNICE",
        question: "Kolik reálných kořenů má rovnice?",
        equation: "x² + 4x + 4 = 0",
        options: ["Žádný", "Jeden", "Dva", "Tři"],
        correct: 1,
        explanation: "D = 16 - 16 = 0. Rovnice má jeden dvojnásobný kořen."
    },
    {
        category: "KVADRATICKÉ ROVNICE",
        question: "Jaké jsou kořeny rovnice?",
        equation: "x² - 9 = 0",
        options: ["x₁ = 3, x₂ = -3", "x₁ = 9, x₂ = -9", "x₁ = 0, x₂ = 9", "x₁ = 3, x₂ = 3"],
        correct: 0,
        explanation: "x² = 9, proto x₁ = 3 a x₂ = -3."
    },
    {
        category: "KVADRATICKÉ ROVNICE",
        question: "Jaký je diskriminant?",
        equation: "x² + 2x + 5 = 0",
        options: ["D = 0", "D = 4", "D = -16", "D = 16"],
        correct: 2,
        explanation: "D = 2² - 4 · 1 · 5 = 4 - 20 = -16."
    },
    {
        category: "KVADRATICKÉ ROVNICE",
        question: "Jaká je hodnota kořene?",
        equation: "x² - 6x + 9 = 0",
        options: ["x = -3", "x = 3", "x = 6", "x = 9"],
        correct: 1,
        explanation: "D = 36 - 36 = 0. Kořen je x = 3."
    }
];


// =================================
// PROMĚNNÉ A PRVKY
// =================================

const startScreen = document.getElementById("quiz-start");
const quizContainer = document.getElementById("quiz-container");
const resultScreen = document.getElementById("quiz-result");

const startButton = document.getElementById("start-quiz");
const nextButton = document.getElementById("next-question");
const restartButton = document.getElementById("restart-quiz");

const questionNumber = document.getElementById("question-number");
const pointsOutput = document.getElementById("quiz-points");
const progressFill = document.getElementById("quiz-progress-fill");

const categoryOutput = document.getElementById("question-category");
const questionOutput = document.getElementById("question-text");
const equationOutput = document.getElementById("question-equation");
const optionsContainer = document.getElementById("answer-options");
const feedback = document.getElementById("question-feedback");

let currentQuestion = 0;
let points = 0;
let selectedAnswer = null;
let finished = false;

let userAnswers = [];


// =================================
// SPUŠTĚNÍ TESTU
// =================================

function startQuiz() {

    currentQuestion = 0;
    points = 0;
    selectedAnswer = null;
    finished = false;
    userAnswers = [];

    startScreen.hidden = true;
    resultScreen.hidden = true;
    quizContainer.hidden = false;

    showQuestion();

}


// =================================
// ZOBRAZENÍ OTÁZKY
// =================================

function showQuestion() {

    selectedAnswer = null;

    const question = questions[currentQuestion];

    questionNumber.textContent =
        "OTÁZKA " + (currentQuestion + 1) + " / " + questions.length;

    pointsOutput.textContent = points + " BODŮ";

    progressFill.style.width =
        (currentQuestion / questions.length * 100) + "%";

    categoryOutput.textContent = question.category;
    questionOutput.textContent = question.question;
    equationOutput.textContent = question.equation;

    optionsContainer.innerHTML = "";

    feedback.hidden = true;
    nextButton.disabled = true;

    question.options.forEach(function(option, index) {

        const button = document.createElement("button");

        button.className = "answer-option";
        button.textContent = option;

        button.addEventListener("click", function() {
            selectAnswer(index);
        });

        optionsContainer.appendChild(button);

    });

}


// =================================
// VÝBĚR ODPOVĚDI
// =================================

function selectAnswer(index) {

    if (selectedAnswer !== null || finished) {
        return;
    }

    selectedAnswer = index;

    const question = questions[currentQuestion];

    const buttons = optionsContainer.querySelectorAll("button");

    buttons.forEach(function(button, buttonIndex) {

        button.disabled = true;

        if (buttonIndex === question.correct) {
            button.classList.add("correct");
        }

        if (buttonIndex === index && index !== question.correct) {
            button.classList.add("wrong");
        }

    });

    const correct = index === question.correct;

    if (correct) {
        points++;
    }

    userAnswers.push({
        selected: index,
        correct: correct
    });

    pointsOutput.textContent = points + " BODŮ";

    feedback.hidden = false;

    if (correct) {

        feedback.className = "quiz-feedback success";
        feedback.textContent = "Správně! " + question.explanation;

    } else {

        feedback.className = "quiz-feedback error";
        feedback.textContent =
            "To není správně. " + question.explanation;

    }

    nextButton.disabled = false;

    if (currentQuestion === questions.length - 1) {
        nextButton.textContent = "Zobrazit výsledky →";
    }

}


// =================================
// DALŠÍ OTÁZKA
// =================================

function nextQuestion() {

    if (selectedAnswer === null) {
        return;
    }

    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResults();
    }

}


// =================================
// VYHODNOCENÍ
// =================================

function showResults() {

    finished = true;

    quizContainer.hidden = true;
    resultScreen.hidden = false;

    const percentage = points / questions.length * 100;

    document.getElementById("final-score").textContent =
        points + "/" + questions.length;

    document.getElementById("final-percentage").textContent =
        percentage + " % úspěšnost";

    document.getElementById("result-bar-fill").style.width =
        percentage + "%";

    let grade;
    let heading;
    let message;

    if (percentage >= 90) {

        grade = "1 – Výborně";
        heading = "Fantastický výsledek!";
        message = "Matematické základy máš opravdu dobře zvládnuté.";

    } else if (percentage >= 75) {

        grade = "2 – Chvalitebně";
        heading = "Velmi dobrá práce!";
        message = "Většinu témat zvládáš. Jen tak dál.";

    } else if (percentage >= 60) {

        grade = "3 – Dobře";
        heading = "Solidní výsledek.";
        message = "Základy už máš, ale některé oblasti si zaslouží zopakovat.";

    } else if (percentage >= 40) {

        grade = "4 – Dostatečně";
        heading = "Ještě to chce trénink.";
        message = "Zkus si znovu projít teorii a procvičit příklady.";

    } else {

        grade = "5 – Nedostatečně";
        heading = "Nevadí, zkus to znovu!";
        message = "Vrať se k výukovým lekcím a postupně si vše zopakuj.";

    }

    document.getElementById("final-grade").textContent = grade;
    document.getElementById("result-heading").textContent = heading;
    document.getElementById("result-message").textContent = message;

    showReview();

}


// =================================
// PŘEHLED ODPOVĚDÍ
// =================================

function showReview() {

    const review = document.getElementById("answer-review");

    review.innerHTML = "";

    questions.forEach(function(question, index) {

        const item = document.createElement("div");

        const answer = userAnswers[index];

        item.className = "review-item " +
            (answer.correct ? "correct" : "wrong");

        item.textContent =
            (index + 1) + ". " + question.equation +
            " – " +
            (answer.correct ? "Správně" : "Špatně") +
            ". Správná odpověď: " +
            question.options[question.correct];

        review.appendChild(item);

    });

}


// =================================
// OVLÁDÁNÍ
// =================================

startButton.addEventListener("click", startQuiz);
nextButton.addEventListener("click", nextQuestion);
restartButton.addEventListener("click", startQuiz);
