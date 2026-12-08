let balance = 5000;
let recharge = 300;
let type = "Premium";

if (recharge > 0) {

    let bonus = 0;

  
    if (recharge > 1000) {
        bonus = 10;
    }
     else if (recharge > 500) {
        bonus = 5;
    }

   
    if (type == "Premium") {
        bonus = bonus + 5;
    }

    let bonusAmount = recharge * bonus / 100;
    let finalBalance = balance + recharge + bonusAmount;

    console.log("Bonus Amount: " + bonusAmount);
    console.log("Final Balance: " + finalBalance);

}
 else {
    console.log("Invalid recharge amount");
}