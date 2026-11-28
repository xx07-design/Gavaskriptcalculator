const firstInput = document.querySelector(".input_first")
const secondInput = document.querySelector(".input_second")
const resultText = document.querySelector(".calculator_result")

const plusEl = document.querySelector(".calculator_plus")
const minusEl = document.querySelector(".calculator_minus")
const multiplyEl = document.querySelector(".calculator_multiply")
const divideEl = document.querySelector(".calculator_divided")
const equalEl = document.querySelector(".calculator_equal")

let operation = "";

plusEl.addEventListener("click", () => {
    operation = "+"
});
minusEl.addEventListener("click", () => {
    operation = "-"
});
multiplyEl.addEventListener("click", () => {
    operation = "*"
});
divideEl.addEventListener("click", () => {
    operation = "/"
});

equalEl.addEventListener("click", () => {
    const firstValue = Number(firstInput.value);
    const secondValue = Number(secondInput.value);
    
    if (firstValue === "" || secondValue === "") {
        resultText.textContent = "enter both numbers";
        return;
    }
    let result;
    switch (operation) {
        case "+":
            result = firstValue + secondValue;
            break;
        case "-":
            result = firstValue - secondValue;
            break;
        case "*":
            result = firstValue * secondValue;
            break;
        case "/":
            if (secondValue === 0) {
                resultText.textContent = "cannot divide by zero";
                return;
            }
            result = firstValue / secondValue;
            break;
        default:
            resultText.textContent = "choose second operation";
            return;

    }
    resultText.textContent = `${result}`;
});

