// =====================
// Step 1: Variable & Array
// =====================

let adjectives = [
  "pretty",
  "smart",
  "happy",
  "brave",
  "kind",
  "fast",
  "cool",
  "strong",
  "cute",
  "calm"
];

let nouns = [
  "butterfly",
  "tiger",
  "lion",
  "flower",
  "star",
  "river",
  "moon",
  "cloud",
  "tree",
  "dragon"
];

let symbols = ["!", "@", "#", "$", "%", "^", "&", "*", "?", "+"];

let newUsername = "";
let newPassword = "";


// =====================
// Step 2: Function generate
// =====================

function generate(option) {
  let random = Math.floor(Math.random() * 10);
  let output = document.getElementById("output");

  if (option === 1) {
    newUsername = adjectives[random] + nouns[random];
    output.innerText = "Generated Username: " + newUsername;
    console.log("Generated Username:", newUsername);
  }

  else if (option === 2) {
    newPassword =
      adjectives[random].toUpperCase() +
      nouns[random] +
      random +
      symbols[random];

    output.innerText = "Generated Password: " + newPassword;
    console.log("Generated Password:", newPassword);
  }
}


// =====================
// Step 3: User Option
// =====================

function handleOption(userOption) {
  if (userOption === 1 || userOption === 2) {
    generate(userOption);
  }
}
