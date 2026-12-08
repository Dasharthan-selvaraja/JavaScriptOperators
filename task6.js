let markes1 = 75;
let markes2 = 85;
let markes3 = 95;

let totalMarks = markes1 + markes2 + markes3;
let averageMarks = totalMarks / 3;

console.log("Total Marks: " + totalMarks);
console.log("Average Marks: " + averageMarks);


// let highestMark = Math.max(markes1, markes2, markes3);
// let lowestMark = Math.min(markes1, markes2, markes3);

let highestMark = markes1;
let lowestMark = markes1;

if (markes2 > highestMark) {
    highestMark = markes2;
}

if (markes3 > highestMark) {
    highestMark = markes3;
}
/* highest mark */

if (markes2 < lowestMark) {
    lowestMark = markes2;
}

if (markes3 < lowestMark) {
    lowestMark = markes3;
}
/* lowest mark */

console.log("Highest Mark: " + highestMark);
console.log("Lowest Mark: " + lowestMark);

if (markes1 == markes2 || markes2 == markes3 || markes1 == markes3) {
    console.log("Tie");
}

else {
    console.log("No Tie");}

    if (highestMark > 90) {
        console.log("outstanding class performance");
    }

    if (averageMarks < 40) {
        console.log("class need improvement");
    }
