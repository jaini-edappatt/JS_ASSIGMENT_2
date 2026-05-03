function calculate(operator) {
  const num1 = parseFloat(document.getElementById('num1').value);
  let result;

  if (operator === '+') {
    result = num1 + num1;
  } else if (operator === '-') {
    result = num1 - num1;
  } else if (operator === '*') {
    result = num1 * num1;
  } else if (operator === '%') {
    result = num1 % num1;
  } else {
    result = 'Invalid operator';
  }

  document.getElementById('result').textContent = result;
}



function calculatesq() {
  let numbers = parseFloat(document.getElementById('numbers').value);
  let optn = document.getElementById("optn").value;
  let result; 

  if (optn === "Square") {
    result = numbers * numbers;
  } else if (optn === "cube") { 
    result = numbers * numbers * numbers;
  } else {
    result = 'Invalid option';
  }

  document.getElementById('result').textContent = result;
}