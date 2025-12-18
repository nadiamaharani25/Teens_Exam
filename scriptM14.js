// CODE PRACTICE 1
var numbers= [111,11,1,111,1111,11,11,111,1,111]

function findNumberLocation(numbers) {
    for (let i = 0; i < numbers.length; i++) { 
        if (numbers[i] === 1111) {
            return i;
        }
    }
}

var numLocation = findNumberLocation(numbers);
console.log(`1111 is located at index ${numLocation}`);


// CODE PRACTICE 2
function cmToMeter(cm){
    var m = cm * 0.01;
    return `${cm} cm is ${m} meter`;
  }
  
  console.log(cmToMeter(100));

function cmToKilometer(cm){
    var km = cm * 0.00001;
    return `${cm} cm is ${km} kilometer`;
  }
  
  console.log(cmToKilometer(100000));

function cmToMillimeter(cm){
    var mm = cm * 10;
    return `${cm} cm is ${mm} millimeter`;
  }
  
  console.log(cmToMillimeter(5));
  

// CODE PRACTICE 3
var guests= ['Kimberly', 'Olivia', 'Sophia', 'Catriona','Michele']

guests.forEach((name) => {
    console.log(`To : ${name}`);
  });