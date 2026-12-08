let age = 19;
let income = 80000;
let coverage = 150000;
let claims = 30;

let rate = 0;


if (age < 25) {
    rate = 15;
} 
else if (age <= 40) {
    rate = 10;
} 
else {
    rate = 12;
}


if (claims > 3) {
    rate = rate + 5;
}

let premium = coverage * rate / 100;
let discount = 0;

if (income > 2000000) {
    discount = premium * 5 / 100;
}

let annualPremium = premium - discount;

console.log("Premium Rate: " + rate + "%");
console.log("Discount: " + discount);
console.log("Annual Premium: " + annualPremium);