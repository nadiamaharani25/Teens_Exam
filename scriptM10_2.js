// STEP 1: List of questions & answers
var questions = [
    "What is the capital of Indonesia?",
    "Which country is famous for Eiffel Tower?",
    "What country has Tokyo as its capital?",
    "Which country is known as the Land of the Rising Sun?",
    "What country uses the currency Dollar?"
  ];
  
  var answers = [
    "Jakarta",
    "France",
    "Japan",
    "Japan",
    "United States"
  ];
  
  // Simulated user answers
  var userAnswers = [
    "Jakarta",
    "France",
    "Japan",
    "China",
    "United States"
  ];
  
  var score = 0;
  var questionNumber = 0;
  
  // STEP 2–4: Loop through questions
  while (questionNumber < questions.length) {
  
    console.log(questions[questionNumber]);
    console.log("User answer: " + userAnswers[questionNumber]);
  
    // STEP 3: Check answer
    if (
      userAnswers[questionNumber].toLowerCase() ===
      answers[questionNumber].toLowerCase()
    ) {
      score += 20;
      console.log("Correct!");
    } else {
      console.log("Wrong!");
    }
  
    questionNumber++;
  }
  
  // STEP 5: Show final score
  console.log("Quiz Finished!");
  console.log("Your final score is: " + score);
  