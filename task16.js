let bill = 39000;
let type = "normal";
let payment =23000;
let customers = 18;

let discount = 0;


if (bill > 10000) {
    discount = 10;
} 
else if (bill > 5000) {
    discount = 5;
}


if (type == "VIP") {
    discount = discount + 5;
}


if (customers > 5) {
    discount = discount + 5;
}

let discountAmount = bill * discount / 100;
let amount = bill - discountAmount;


let serviceCharge = 0;

if (payment == "Card") {
    serviceCharge = amount * 2 / 100;
}

let finalBill = amount + serviceCharge;

console.log("Discount: " + discountAmount);
console.log("Service Charge: " + serviceCharge);
console.log("Final Bill: " + finalBill);