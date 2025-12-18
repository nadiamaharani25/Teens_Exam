// Generate random numbers between 1 - 10
var num1 = Math.floor(Math.random() * 10) + 1;
var num2 = Math.floor(Math.random() * 10) + 1;

var operators = ['x', '+', '-', ':'];

// random integer 0 - 3
var random = Math.floor(Math.random() * 4);

// choose random operator
var choosenOperator = operators[random];

// calculator
switch (choosenOperator) {
    case 'x':
        total = num1 * num2;
        console.log(total);
        break;

    case '+':
        total = num1 + num2;
        console.log(total);
        break;

    case '-':
        total = num1 - num2;
        console.log(total);
        break;

    case ':':
        total = num1 / num2;
        console.log(total);
        break;
}

// Output / Result
console.log("Num1:", num1);
console.log("Num2:", num2);
console.log("Operator:", choosenOperator);
