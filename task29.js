let price1 = 200;
let quantities1 = 5;

let price2 = 300;
let quantities2 = 5;

let price3 = 400;
let quantities3 = 5;

let membership = "premium";
let payment = "card";


let total1 = price1 * quantities1;
let total2 = price2 * quantities2;
let total3 = price3 * quantities3;
let subtotal = total1 + total2 + total3;

let discount = 0;


if (subtotal > 10000) {
    discount = 10;
} else if (subtotal > 5000) {
    discount = 5;
}

if (membership == "Premium") {
    discount = discount + 5;
}

let discountAmount = subtotal * discount / 100;
let finalBill = subtotal - discountAmount;

if (payment == "Card") {
    finalBill = finalBill + (finalBill * 2 / 100);
}

console.log("Product 1 Total: " + total1);
console.log("Product 2 Total: " + total2);
console.log("Product 3 Total: " + total3);
console.log("Subtotal: " + subtotal);
console.log("Discount: " + discountAmount);
console.log("Final Bill: " + finalBill);


if (price1 >= price2 && price1 >= price3) {
    console.log("Most Expensive: Product 1");
}
 else if (price2 >= price3) {
    console.log("Most Expensive: Product 2");
} 
else {
    console.log("Most Expensive: Product 3");
}