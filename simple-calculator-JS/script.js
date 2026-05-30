let num1Input = document.getElementById("num1");
let num2Input = document.getElementById("num2");

let addBtn = document.getElementById("addBtn");
let subtractBtn = document.getElementById("subtractBtn");
let multiplyBtn = document.getElementById("multiplyBtn");
let divideBtn = document.getElementById("divideBtn");

let result = document.getElementById("result");

function getNumbers() {
  let num1 = Number(num1Input.value);
  let num2 = Number(num2Input.value);

  return {
    num1: num1,
    num2: num2
  };
}

addBtn.addEventListener("click", function() {
  let numbers = getNumbers();
  let answer = numbers.num1 + numbers.num2;

  result.textContent = "Result: " + answer;
});

subtractBtn.addEventListener("click", function() {
  let numbers = getNumbers();
  let answer = numbers.num1 - numbers.num2;

  result.textContent = "Result: " + answer;
});

multiplyBtn.addEventListener("click", function() {
  let numbers = getNumbers();
  let answer = numbers.num1 * numbers.num2;

  result.textContent = "Result: " + answer;
});

divideBtn.addEventListener("click", function() {
  let numbers = getNumbers();

  if (numbers.num2 === 0) {
    result.textContent = "Cannot divide by zero";
    return;
  }

  let answer = numbers.num1 / numbers.num2;

  result.textContent = "Result: " + answer;
});