// STEP 1: Input operator and numbers
var operator = "+";
var firstNumber = 14;
var secondNumber = 6;
var result = 0;

// STEP 2: Check if inputs are numbers
if (isNaN(firstNumber) || isNaN(secondNumber)) {
  console.log("Input must be a number");
} else {

  // STEP 3: Check operator and calculate
  if (operator === "+") {
    result = firstNumber + secondNumber;
  } else if (operator === "-") {
    result = firstNumber - secondNumber;
  } else if (operator === "*") {
    result = firstNumber * secondNumber;
  } else if (operator === "/") {
    result = firstNumber / secondNumber;
  } else {
    console.log("No operator selected");
  }

  // STEP 4: Display result
  console.log(firstNumber + " " + operator + " " + secondNumber + " = " + result);
}

