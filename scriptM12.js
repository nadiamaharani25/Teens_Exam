var area;
var circum;

function square(side){
    area = side*side;
    circum = 4*side;
    console.log('---Square-----')
    console.log(`Area : ${area} `)
    console.log(`Circumference : ${circum}`)

    document.getElementById("squareResult").innerHTML =
    "<strong>---Square-----</strong><br>" +
    "Area: " + area + "<br>" +
    "Circumference: " + circum;
}

function rect(length, width){
    area = length*width;
    circum = 2 * (length+width);
    console.log('---Rectangle-----')
    console.log(`Area :  ${area} `)
    console.log(`Circumference : ${circum}`)

    document.getElementById("rectResult").innerHTML =
    "<strong>---Rectangle-----</strong><br>" +
    "Area: " + area + "<br>" +
    "Circumference: " + circum;
}


