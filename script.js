let display = document.getElementById("display");
let firstValue = null;
let operator = null;
let waitingForSecond = false;

function appendNumber(num) {
  if (waitingForSecond) {
    display.textContent = num;
    waitingForSecond = false;
  } else {
    display.textContent = display.textContent === "0" ? num : display.textContent + num;
  }
}

function appendDot() {
  if (!display.textContent.includes(".")) {
    display.textContent += ".";
  }
}

function clearDisplay() {
  display.textContent = "0";
  firstValue = null;
  operator = null;
  waitingForSecond = false;
}

function toggleSign() {
  display.textContent = String(parseFloat(display.textContent) * -1);
}

function percent() {
  display.textContent = String(parseFloat(display.textContent) / 100);
}

function setOperator(op) {
  firstValue = parseFloat(display.textContent);
  operator = op;
  waitingForSecond = true;
}

function calculate() {
  if (operator === null) return;
  let secondValue = parseFloat(display.textContent);
  let result = 0;

  switch (operator) {
    case "+": result = firstValue + secondValue; break;
    case "-": result = firstValue - secondValue; break;
    case "*": result = firstValue * secondValue; break;
    case "/": result = firstValue / secondValue; break;
  }

  display.textContent = result;
  operator = null;
}
