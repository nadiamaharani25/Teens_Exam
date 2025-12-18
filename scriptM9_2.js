var randomNumber;
var expectedNumber = 5;

do {
  randomNumber = Math.floor(Math.random() * 11); // 0–10
  console.log("Random number: " + randomNumber);
} while (randomNumber !== expectedNumber);

console.log("Program stopped. Number found: " + randomNumber);

