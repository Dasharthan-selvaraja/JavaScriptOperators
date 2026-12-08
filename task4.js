let maths = 95;
let science = 90;
let english = 95;
let income = 160000;


let averageMarks = (maths + science + english) / 3;

console.log("Average Marks: " + averageMarks);

if (averageMarks >= 85 && income < 100000){
console.log("scholarship100%");
}

else if (averageMarks >= 75 && income < 150000){
    console.log("scholarship50%");
}
else {
    console.log("No scholarship");
}