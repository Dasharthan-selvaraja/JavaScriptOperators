let amount = 35000;
let type = "premium";
let membership = "yes";
let discount = 0;


if (amount > 50000){
    discount = 15;
}
else if (amount > 25000){ 
    discount = 10;
}

else if (amount > 10000){
    discount = 5;
}

if (type == "premium" && membership == "yes") {
    discount = discount + 5;
}

let discountAmount = amount * discount / 100;

let finalBill = amount - discount;

console.log("discount: " + discount);
console.log("finalBill: " + finalBill);

