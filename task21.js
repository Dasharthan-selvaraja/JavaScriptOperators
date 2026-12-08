let age = 12;
let days = 8;
let roomType = "standard";
let rooms = 30;
let membership = "Luxury";



if (age >= 18 && rooms > 0) {

    let rate = 0;


    if (roomType == "Standard") {
        rate = 5000;
    }
     else if (roomType == "Deluxe") {
        rate = 8000;
    } 
    else if (roomType == "Luxury") {
        rate = 15000;
    }

    let discount = 0;

  
    if (membership == "Premium") {
        discount = 10;
    }

    
    if (days > 7) {
        discount = discount + 5;
    }

    let total = rate * days;
    let discountAmount = total * discount / 100;
    let finalPayment = total - discountAmount;

    console.log("Total: " + total);
    console.log("Discount: " + discountAmount);
    console.log("Final Payment: " + finalPayment);

} 
else {
    console.log("Booking not allowed");
}