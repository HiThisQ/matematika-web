
// =================================
// POSTUPNÉ ŘEŠENÍ ROVNICE
// =================================

const steps = [
    {
        equation: "2x + 4 = 10",
        explanation: "Máme rovnici 2x + 4 = 10. Nejprve potřebujeme odstranit číslo 4 na levé straně. Odečteme tedy 4 od obou stran."
    },
    {
        equation: "2x = 10 - 4",
        explanation: "Odečetli jsme 4 od obou stran rovnice. Nyní můžeme provést odčítání a získat 2x = 6."
    },
    {
        equation: "2x = 6",
        explanation: "Abychom získali samotnou neznámou x, vydělíme obě strany číslem 2."
    },
    {
        equation: "x = 3",
        explanation: "Výborně! Získali jsme výsledek x = 3. To je řešení naší lineární rovnice."
    }
];

let currentStep = 0;

const equation = document.getElementById("solver-equation");
const explanation = document.getElementById("solver-explanation");
const counter = document.getElementById("step-counter");
const progress = document.getElementById("solver-progress-fill");
const nextButton = document.getElementById("next-step");

nextButton.addEventListener("click", function () {

    if (currentStep < steps.length - 1) {
        currentStep++;
    }

    equation.textContent = steps[currentStep].equation;
    explanation.textContent = steps[currentStep].explanation;

    counter.textContent = "KROK " + currentStep + " / 3";

    progress.style.width = (currentStep / 3 * 100) + "%";

    if (currentStep === 3) {
        nextButton.textContent = "Začít znovu ↻";
    }

    if (currentStep === 3 && nextButton.dataset.finished === "true") {
        currentStep = 0;
        nextButton.dataset.finished = "false";
        nextButton.textContent = "Zobrazit první krok →";
    } else if (currentStep === 3) {
        nextButton.dataset.finished = "true";
    }

});


// =================================
// PROCVIČOVÁNÍ
// =================================

const practiceForm = document.getElementById("practice-form");
const answerInput = document.getElementById("answer");
const feedback = document.getElementById("practice-feedback");
const hintButton = document.getElementById("show-hint");
const hint = document.getElementById("hint");

practiceForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const answer = Number(answerInput.value);

    feedback.hidden = false;
    feedback.className = "feedback-box";

    if (answer === 5) {

        feedback.textContent =
            "Správně! Výborná práce. 3x + 5 = 20, tedy 3x = 15 a x = 5.";

        feedback.classList.add("success");

    } else {

        feedback.textContent =
            "To není správný výsledek. Zkus to ještě jednou nebo využij nápovědu.";

        feedback.classList.add("error");

    }

});


// =================================
// NÁPOVĚDA
// =================================

hintButton.addEventListener("click", function () {

    hint.hidden = !hint.hidden;

    hintButton.textContent = hint.hidden
        ? "Potřebuji nápovědu"
        : "Skrýt nápovědu";

});
