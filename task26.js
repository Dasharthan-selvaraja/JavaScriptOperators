let age = 35;
let ticketClass = "Business";
let distance = 10;
let student = "yes";

let rate = 0;

if (ticketClass == "Economy") {
    rate = 15;
} 
else if (ticketClass == "Business") {
    rate = 30;
}
 else if (ticketClass == "First") {
    rate = 50;
}

let fare = rate * distance;
let discount = 0;


if (age < 12) {
    discount = 20;
}
 else if (student == "Yes") {
    discount = 10;
}
else{
    discount = 0;
}


let discountAmount = fare * discount / 100;
let finalPrice = fare - discountAmount;


if (distance > 1000) {
    finalPrice = finalPrice + 2000;
}

console.log("Fare: " + fare);
console.log("Discount: " + discountAmount);
console.log("Final Ticket Price: " + finalPrice);