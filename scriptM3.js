let currentScore = 1858;
let xpTrigger = 500;

let remainder = currentScore % xpTrigger;

let scoreNeeded = xpTrigger - remainder;

console.log("Current score :", currentScore);
console.log("Score needed to get the next XP :", scoreNeeded);