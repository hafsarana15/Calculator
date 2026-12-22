var display = document.getElementById("result");
var current = "0";

function press(val) {
    if (current === "0" && val !== ".") {
        current = val;
    } else {
        current += val;
    }
    updateDisplay();
}

function updateDisplay() {

    display.innerText = current;
}

function clearAll() {
    current = "0";
    updateDisplay();
}

function backspace() {
    if (current.length > 1) {
        current = current.slice(0, -1);
    } else {
        current = "0";
    }
    updateDisplay();
}

function toggleSign() {
    if (current !== "0") {
        if (current.startsWith("-")) {
            current = current.substring(1);
        } else {
            current = "-" + current;
        }
    }
    updateDisplay();
}

function calculate() {
    try {

        var result = eval(current);

        if (result.toString().length > 10) {
            result = parseFloat(result.toFixed(8));
        }

        current = result.toString();
        updateDisplay();
    } catch (error) {
        display.innerText = "Error";
        current = "0";
    }
}