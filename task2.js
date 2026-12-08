let age = 25;
let mathematic = 85;
let science = 90;
let english = 75;

let averageMarks = (mathematic + science + english) / 3;
console.log("Average Marks: " + averageMarks);

if (age < 18) {
    console.log("Not eligible age must be 18 or above");
}
else if (mathematic < 60){
    console.log("Not eligible mathematics marks must be 60 or above")
}
else if (science < 50){
    console.log("Not eligible science marks must be 50 or above")
}
else if (english < 50){
    console.log("Not eligible english marks must be 50 or above")
}
else if (averageMarks >= 80 ) {
    console.log("Eligible for scholarship");
}
else if (averageMarks >= 65)  {
    console.log("Direct Admission");
}
else {
    console.log("Normal Admission");
}