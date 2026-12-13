
// =================================
// GENERÁTOR MATEMATICKÝCH PŘÍKLADŮ
// =================================

const typeSelect = document.getElementById("exercise-type");
const equationOutput = document.getElementById("exercise-equation");
const instruction = document.getElementById("exercise-instruction");

const form = document.getElementById("exercise-form");
const linearAnswer = document.getElementById("exercise-answer");
const rootOne = document.getElementById("root-one");
const rootTwo = document.getElementById("root-two");

const linearBox = document.getElementById("linear-answer");
const quadraticBox = document.getElementById("quadratic-answer");

const feedback = document.getElementById("exercise-feedback");
const solution = document.getElementById("exercise-solution");

const nextButton = document.getElementById("next-exercise");
const solutionButton = document.getElementById("solution-button");

const scoreOutput = document.getElementById("score");
const totalOutput = document.getElementById("total");
const percentageOutput = document.getElementById("percentage");
const numberOutput = document.getElementById("exercise-number");

let currentAnswer;
let currentSolution;
let currentType;
let exerciseNumber = 0;

let score = 0;
let total = 0;
let answered = false;


// Náhodné celé číslo
function randomNumber(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}


// =================================
// GENEROVÁNÍ LINEÁRNÍ ROVNICE
// =================================

function generateLinear() {

    const a = randomNumber(2, 8);
    const x = randomNumber(-8, 8);
    const b = randomNumber(-10, 10);

    const c = a * x + b;

    const sign = b >= 0 ? "+" : "-";

    const equation =
        a + "x " + sign + " " + Math.abs(b) + " = " + c;

    currentAnswer = x;

    currentSolution =
        "Máme rovnici: " + equation + ".\n\n" +
        "1. Odečteme " + b + " od obou stran.\n" +
        "2. Dostaneme " + a + "x = " + (c - b) + ".\n" +
        "3. Vydělíme obě strany číslem " + a + ".\n" +
        "4. Výsledek je x = " + x + ".";

    equationOutput.textContent = equation;
    instruction.textContent = "Vypočítej hodnotu neznámé x.";
}


// =================================
// GENEROVÁNÍ KVADRATICKÉ ROVNICE
// =================================

function generateQuadratic() {

    const x1 = randomNumber(-7, 7);
    let x2 = randomNumber(-7, 7);

    while (x1 === x2) {
        x2 = randomNumber(-7, 7);
    }

    // (x - x1)(x - x2) = 0
    const b = -(x1 + x2);
    const c = x1 * x2;

    let equation = "x²";

    if (b > 0) {
        equation += " + " + b + "x";
    } else if (b < 0) {
        equation += " - " + Math.abs(b) + "x";
    }

    if (c > 0) {
        equation += " + " + c;
    } else if (c < 0) {
        equation += " - " + Math.abs(c);
    }

    equation += " = 0";

    currentAnswer = [Math.min(x1, x2), Math.max(x1, x2)];

    const D = b * b - 4 * c;

    currentSolution =
        "Máme rovnici: " + equation + ".\n\n" +
        "1. Vypočítáme diskriminant D = b² - 4ac.\n" +
        "2. D = " + b + "² - 4 · 1 · " + c + " = " + D + ".\n" +
        "3. Použijeme vzorec x = (-b ± √D) / 2a.\n" +
        "4. Kořeny jsou x₁ = " + currentAnswer[0] +
        " a x₂ = " + currentAnswer[1] + ".";

    equationOutput.textContent = equation;
    instruction.textContent = "Vypočítej oba kořeny kvadratické rovnice.";
}


// =================================
// NOVÝ PŘÍKLAD
// =================================

function newExercise() {

    currentType = typeSelect.value;

    answered = false;

    exerciseNumber++;

    numberOutput.textContent = "PŘÍKLAD " + exerciseNumber;

    feedback.hidden = true;
    solution.hidden = true;

    solutionButton.textContent = "Zobrazit postup řešení";

    linearAnswer.value = "";
    rootOne.value = "";
    rootTwo.value = "";

    if (currentType === "linear") {

        linearBox.hidden = false;
        quadraticBox.hidden = true;

        generateLinear();

    } else {

        linearBox.hidden = true;
        quadraticBox.hidden = false;

        generateQuadratic();

    }

}


// =================================
// KONTROLA ODPOVĚDI
// =================================

form.addEventListener("submit", function(event) {

    event.preventDefault();

    let correct = false;

    if (currentType === "linear") {

        const answer = Number(linearAnswer.value);

        correct = Math.abs(answer - currentAnswer) < 0.000001;

    } else {

        const answer1 = Number(rootOne.value);
        const answer2 = Number(rootTwo.value);

        if (rootOne.value === "" || rootTwo.value === "") {
            return;
        }

        correct =
            (Math.abs(answer1 - currentAnswer[0]) < 0.000001 &&
             Math.abs(answer2 - currentAnswer[1]) < 0.000001) ||

            (Math.abs(answer1 - currentAnswer[1]) < 0.000001 &&
             Math.abs(answer2 - currentAnswer[0]) < 0.000001);

    }

    feedback.hidden = false;
    feedback.className = "feedback-box";

    if (!answered) {

        total++;

        if (correct) {
            score++;
        }

        answered = true;

        updateStatistics();

    }

    if (correct) {

        feedback.textContent =
            "Správně! Výborná práce. Můžeš pokračovat dalším příkladem.";

        feedback.classList.add("success");

    } else {

        feedback.textContent =
            "Tentokrát to nevyšlo. Zkus to znovu nebo si zobraz postup řešení.";

        feedback.classList.add("error");

    }

});


// =================================
// STATISTIKY
// =================================

function updateStatistics() {

    scoreOutput.textContent = score;
    totalOutput.textContent = total;

    const percentage = total === 0
        ? 0
        : Math.round(score / total * 100);

    percentageOutput.textContent = percentage + " %";

}


// =================================
// ZOBRAZENÍ POSTUPU
// =================================

solutionButton.addEventListener("click", function() {

    solution.hidden = !solution.hidden;

    if (solution.hidden) {

        solutionButton.textContent = "Zobrazit postup řešení";

    } else {

        solution.textContent = currentSolution;
        solutionButton.textContent = "Skrýt postup řešení";

    }

});


// =================================
// OVLÁDÁNÍ
// =================================

nextButton.addEventListener("click", newExercise);

typeSelect.addEventListener("change", newExercise);


// První příklad při načtení
newExercise();
