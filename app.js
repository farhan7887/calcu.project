const display = document.getElementById("display");
const historyDiv = document.getElementById("history");

let isDegree = true;
let memory = 0;

function append(val) {
    display.value += val;
}

function clearDisplay() {
    display.value = "";
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

function calculate() {
    try {
        let result = eval(display.value);
        historyDiv.innerHTML += display.value + " = " + result + "<br>";
        display.value = result;
    } catch {
        display.value = "Error";
    }
}

function toggleMode() {
    isDegree = !isDegree;
    document.getElementById("mode").innerText = isDegree ? "DEG" : "RAD";
}

function toRad(val) {
    return isDegree ? val * Math.PI / 180 : val;
}

function func(type) {
    let val = parseFloat(display.value);
    if (isNaN(val)) return;

    let result;
    switch(type) {
        case 'sin': result = Math.sin(toRad(val)); break;
        case 'cos': result = Math.cos(toRad(val)); break;
        case 'tan': result = Math.tan(toRad(val)); break;
        case 'log': result = Math.log10(val); break;
        case 'ln': result = Math.log(val); break;
        case 'sqrt': result = Math.sqrt(val); break;
    }
    display.value = result;
}

function power() {
    display.value += "**";
}

function square() {
    display.value = Math.pow(display.value, 2);
}

function factorial() {
    let n = parseInt(display.value);
    if (n < 0) return display.value = "Error";
    let f = 1;
    for (let i = 1; i <= n; i++) f *= i;
    display.value = f;
}

// Memory
function memoryAdd() {
    memory += parseFloat(display.value) || 0;
}

function memorySubtract() {
    memory -= parseFloat(display.value) || 0;
}

function memoryRecall() {
    display.value = memory;
}

function memoryClear() {
    memory = 0;
}

// Keyboard support
document.addEventListener("keydown", (e) => {
    if (!isNaN(e.key) || "+-*/().".includes(e.key)) {
        append(e.key);
    } else if (e.key === "Enter") {
        calculate();
    } else if (e.key === "Backspace") {
        deleteLast();
    }
});