// let stock = 8;
// let quantity = 5;
// let price = 5000;

// let total = 0;
// let remaining = 0;

// if (stock <= 0) {
//     console.log("Out of Stock");
// }
// else if (quantity <= 0) {
//     console.log("Invalid Quantity");
// }
// else if (quantity > stock) {
//     console.log("Order Rejected: Not Enough Stock");
// }
// else {
//     total = quantity * price;
//     remaining = stock - quantity;

//     console.log("Total Price:", total);
//     console.log("Remaining Stock:", remaining);

//     if (remaining < 5) {
//         console.log("Low Stock Alert");
//     }

//     if (total > 100000) {
//         console.log("Manager Approval Required");
//     }
//     else {
//         console.log("Order Confirmed");
//     }
// }


let stock = 10;
let quantity = 5;
let price = 45000;

if (stock == 0) {
    console.log("Out of Stock");
}
 else if (quantity > stock) {
    console.log("Rejected: Requested quantity exceeds stock");
} 
else {

    let remaining = stock - quantity;
    let total = quantity * price;

    console.log("Remaining Stock: " + remaining);
    console.log("Total Price: LKR " + total);

    if (remaining < 5) {
        console.log("Low Stock Alert");
    }

    if (total > 100000) {
        console.log("Manager approval required");
    }
}