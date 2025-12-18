// Steve's playtime every day
let dailyHours = [2, 2, 3, 3, 1, 4, 5]; // Monday - Sunday
let limit = 2;

let totalHours = 0;
let daysExceeded = 0;

for (let i = 0; i < dailyHours.length; i++) {
    totalHours += dailyHours[i];
    if (dailyHours[i] > limit) {
        daysExceeded++;
    }
}

console.log("Total hours Steve played in a week:", totalHours);
console.log("Number of days Steve exceeded the game time limit:", daysExceeded);
