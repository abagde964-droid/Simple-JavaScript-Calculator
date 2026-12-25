const display = document.getElementById("display");

let firstNumber = null;
let selectedOperator = null;
let waitingForSecondNumber = false;

function appendNumber(number) {
    if (waitingForSecondNumber) {
        display.value = number;
        waitingForSecondNumber = false;
    } else {
        display.value += number;
    }
}

function chooseOperator(operator) {
    if (display.value === "") return;

    if (firstNumber !== null && !waitingForSecondNumber) {
        calculate();
    }

    firstNumber = Number(display.value);
    selectedOperator = operator;
    waitingForSecondNumber = true;
}

function calculate() {
    if (firstNumber === null || selectedOperator === null || display.value === "") {
        return;
    }

    const secondNumber = Number(display.value);
    let result;

    switch (selectedOperator) {
        case "+":
            result = firstNumber + secondNumber;
            break;
        case "-":
            result = firstNumber - secondNumber;
            break;
        case "*":
            result = firstNumber * secondNumber;
            break;
        case "/":
            if (secondNumber === 0) {
                display.value = "Cannot divide by zero";
                firstNumber = null;
                selectedOperator = null;
                waitingForSecondNumber = true;
                return;
            }
            result = firstNumber / secondNumber;
            break;
        default:
            return;
    }

    display.value = String(Number(result.toFixed(8)));
    firstNumber = null;
    selectedOperator = null;
    waitingForSecondNumber = true;
}

function clearDisplay() {
    display.value = "";
    firstNumber = null;
    selectedOperator = null;
    waitingForSecondNumber = false;
}
