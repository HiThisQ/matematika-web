
// =================================
// INTERAKTIVNÍ KVADRATICKÁ FUNKCE
// =================================

const inputA = document.getElementById("coef-a");
const inputB = document.getElementById("coef-b");
const inputC = document.getElementById("coef-c");

const equation = document.getElementById("live-equation");
const discriminantOutput = document.getElementById("graph-discriminant");
const rootCountOutput = document.getElementById("graph-root-count");
const statusOutput = document.getElementById("graph-status");

const graphPath = document.getElementById("parabola-path");
const graphGrid = document.getElementById("graph-grid");
const graphAxes = document.getElementById("graph-axes");
const graphRoots = document.getElementById("graph-roots");

const graphError = document.getElementById("graph-error");

const resetButton = document.getElementById("reset-graph");


// Rozměry grafu
const width = 500;
const height = 350;

const minX = -6;
const maxX = 6;
const minY = -10;
const maxY = 12;


// Převod matematických souřadnic na SVG souřadnice
function convertX(x) {
    return (x - minX) / (maxX - minX) * width;
}

function convertY(y) {
    return height - (y - minY) / (maxY - minY) * height;
}


// Vykreslení mřížky a os
function drawGrid() {

    graphGrid.innerHTML = "";
    graphAxes.innerHTML = "";

    for (let x = minX; x <= maxX; x++) {

        let position = convertX(x);

        graphGrid.innerHTML +=
            `<line x1="${position}" y1="0"
            x2="${position}" y2="${height}"/>`;

        if (x !== 0) {
            graphAxes.innerHTML +=
                `<text x="${position}" y="${convertY(0) + 17}"
                text-anchor="middle">${x}</text>`;
        }
    }

    for (let y = minY; y <= maxY; y += 2) {

        let position = convertY(y);

        graphGrid.innerHTML +=
            `<line x1="0" y1="${position}"
            x2="${width}" y2="${position}"/>`;

        if (y !== 0) {
            graphAxes.innerHTML +=
                `<text x="${convertX(0) - 10}"
                y="${position + 4}" text-anchor="end">${y}</text>`;
        }
    }

    // Osa x
    graphAxes.innerHTML +=
        `<line x1="0" y1="${convertY(0)}"
        x2="${width}" y2="${convertY(0)}"/>`;

    // Osa y
    graphAxes.innerHTML +=
        `<line x1="${convertX(0)}" y1="0"
        x2="${convertX(0)}" y2="${height}"/>`;

}


// Formátování rovnice do čitelné podoby
function formatEquation(a, b, c) {

    let result = "y = " + a + "x²";

    if (b > 0) {
        result += " + " + b + "x";
    } else if (b < 0) {
        result += " - " + Math.abs(b) + "x";
    }

    if (c > 0) {
        result += " + " + c;
    } else if (c < 0) {
        result += " - " + Math.abs(c);
    }

    return result;
}


// Výpočet a vykreslení paraboly
function updateGraph() {

    const a = Number(inputA.value);
    const b = Number(inputB.value);
    const c = Number(inputC.value);

    graphError.hidden = true;

    if (
        inputA.value.trim() === "" ||
        inputB.value.trim() === "" ||
        inputC.value.trim() === "" ||
        !Number.isFinite(a) ||
        !Number.isFinite(b) ||
        !Number.isFinite(c)
    ) {
        graphError.textContent = "Zadej platné číselné hodnoty všech koeficientů.";
        graphError.hidden = false;
        return;
    }

    if (a === 0) {

        graphError.textContent =
            "Koeficient a nesmí být roven nule. Jinak nejde o kvadratickou rovnici.";

        graphError.hidden = false;
        graphPath.setAttribute("d", "");
        graphRoots.innerHTML = "";

        discriminantOutput.textContent = "—";
        rootCountOutput.textContent = "—";
        statusOutput.textContent = "Neplatná rovnice";
        equation.textContent = "Není kvadratická rovnice";

        return;
    }

    // Diskriminant
    const D = b * b - 4 * a * c;

    discriminantOutput.textContent = D;
    equation.textContent = formatEquation(a, b, c);

    // Počet kořenů
    if (D > 0) {

        rootCountOutput.textContent = "2";
        statusOutput.textContent = "Dva kořeny";

    } else if (D === 0) {

        rootCountOutput.textContent = "1";
        statusOutput.textContent = "Jeden kořen";

    } else {

        rootCountOutput.textContent = "0";
        statusOutput.textContent = "Bez reálných kořenů";

    }

    // Vykreslení paraboly
    let path = "";

    for (let x = minX; x <= maxX; x += 0.05) {

        const y = a * x * x + b * x + c;

        const svgX = convertX(x);
        const svgY = convertY(y);

        if (svgY < -1000 || svgY > 1500) {
            path += "";
            continue;
        }

        if (path === "") {
            path = `M ${svgX} ${svgY}`;
        } else {
            path += ` L ${svgX} ${svgY}`;
        }

    }

    graphPath.setAttribute("d", path);

    // Vykreslení kořenů
    graphRoots.innerHTML = "";

    if (D >= 0) {

        const x1 = (-b - Math.sqrt(D)) / (2 * a);
        const x2 = (-b + Math.sqrt(D)) / (2 * a);

        if (x1 >= minX && x1 <= maxX) {
            graphRoots.innerHTML +=
                `<circle cx="${convertX(x1)}"
                cy="${convertY(0)}" r="6"/>`;
        }

        if (D > 0 && x2 >= minX && x2 <= maxX) {
            graphRoots.innerHTML +=
                `<circle cx="${convertX(x2)}"
                cy="${convertY(0)}" r="6"/>`;
        }

    }

}


// Reakce na změnu koeficientů
inputA.addEventListener("input", updateGraph);
inputB.addEventListener("input", updateGraph);
inputC.addEventListener("input", updateGraph);


// Obnovení původních hodnot
resetButton.addEventListener("click", function () {

    inputA.value = 1;
    inputB.value = -5;
    inputC.value = 6;

    updateGraph();

});


// Spuštění při načtení stránky
drawGrid();
updateGraph();
