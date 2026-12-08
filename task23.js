let vehicle = "van";
let speedLimit = "110kmh";
let speed = "111kmh";
let violations = 2;

let excess = speed - speedLimit;
let fine = 0;

if (excess <= 0) {
    fine = 0;
} 
else if (excess <= 10) {
    fine = 1000;
}
 else if (excess <= 20) {
    fine = 2000;
}
 else {
    fine = 5000;
}

console.log("Vehicle Type: " + vehicle);
console.log("Fine: LKR " + fine);

if (violations > 3) {
    console.log("High Risk Driver");
}