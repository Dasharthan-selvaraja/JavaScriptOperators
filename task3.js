let workDays = 165;
let attendedDays = 153;
let assignment = 90;

let attendance = (attendedDays / workDays) * 100;
console.log("Attendance: " + attendance + "%");

if (attendance >= 90 && assignment >= 80) {
console.log("Excellent");
}

else if (attendance >= 75) {
    console.log("Selected");
}

else if (attendance >= 60){
    console.log("Warning");
} 

else {
    console.log("Not Selected");
}
