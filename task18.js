let stock = 10000;
let minStock = 99;
let sellingPrice = 20000;
let purchasePrice = 500000;
let budget = 100000;





if (stock < minStock) {

    let quantity = 100 - stock;
    let cost = quantity * purchasePrice;

    console.log("Quantity Needed: " + quantity);
    console.log("Purchase Cost: " + cost);

   
    if (budget >= cost) {
        console.log("Budget is sufficient");
    } else {
        console.log("Budget is not sufficient");
    }

} else {
    console.log("No need to purchase");
}


let profit = sellingPrice - purchasePrice;
let margin = profit / sellingPrice * 100;

console.log("Profit Per Unit: " + profit);
console.log("Profit Margin: " + margin + "%");

if (margin < 10) {
    console.log("Low Profit Margin");
}