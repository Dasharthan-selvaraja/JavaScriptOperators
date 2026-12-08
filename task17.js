let vehicle = car;
let days = 19;
let age = 40;
let license = "yes";
let rate = 0;
 let discount = 0;

if (age >= 21 && license == "Yes") {

   
    if (vehicle == "van") {
        rate = 8000;
    } 
    
    else if (vehicle == "Car") {
        rate = 5000;
    } 
    
    else if (vehicle == "bike") {
        rate = 2000;
    }

    
   

    if (days > 15) {
        discount = 20;
    } 
    
    else if (days > 7) {
        discount = 10;
    }

    let total = rate * days;
    let discountAmount = total * discount / 100;
    let finalCost = total - discountAmount;

    console.log("Total: " + total);
    console.log("Discount: " + discountAmount);
    console.log("Total Rental Cost: " + finalCost);

} else {
    console.log("You cannot rent a vehicle");
}