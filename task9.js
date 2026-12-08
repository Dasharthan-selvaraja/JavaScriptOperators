let unit = 1004;
let bill = 0;

if (unit < 0) {
    console.log("invalid unit");
}

else if (unit <=30) {
    bill = unit * 8;
}

else if (unit <= 60) {
    bill = (30 * 8) + ((unit - 30) * 10);
}

else if (unit <= 100) {
    bill = (30 * 8) + (30 * 10) + ((unit - 60) * 16);
}

else {
    bill = (30 * 8) + (30 * 10) + (40 * 16) + ((unit - 100) * 25);
    bill = bill + (bill * 0.10);
}

console.log("Total bill: " + bill);

if (bill > 5000) {
    console.log("high Electricity usage");
}   