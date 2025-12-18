let random = Math.floor(Math.random() * 10);

// array adjectives (10 words)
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

// array nouns (10 words)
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

// array symbols (10 symbols)
let symbols = ["!", "@", "#", "$", "%", "^", "&", "*", "?", "+"];

// variables for result
let newUsername = "";
let newPassword = "";


// =====================
// Step 2: Function generate
// =====================

function generate(option) {

  if (option === 1) {
    newUsername = adjectives[random] + nouns[random];
    console.log("Generated Username:", newUsername);
  } 
  
  else if (option === 2) {
    newPassword =
      adjectives[random].toUpperCase() +
      nouns[random] +
      random +
      symbols[random];

    console.log("Generated Password:", newPassword);
  }
}


// =====================
// Step 3: Call function
// =====================

generate(1); // generate username
generate(2); // generate password
