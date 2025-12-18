// Example position
var x = 5;   
var y = -3;

if (x > 0 && y > 0) {
    console.log("Player is on the top right");
} else if (x > 0 && y < 0) {
    console.log("Player is on the bottom right");
} else if (x < 0 && y > 0) {
    console.log("Player is on the top left");
} else if (x < 0 && y < 0) {
    console.log("Player is on the bottom left");
} else if (x === 0 && y === 0) {
    console.log("Player is in the middle");
} else if (x === 0) {
    console.log("Player is on the Y-axis");
} else if (y === 0) {
    console.log("Player is on the X-axis");
}
