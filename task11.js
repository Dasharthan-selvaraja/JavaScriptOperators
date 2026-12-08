let deposit = 10000;
let type = "Fixed";
let months = 12;
let rate = 0;

if (deposit < 10000) {
  console.log("Minimum Deposit is LKR 10,000");
} 

else {
        if (type == "Savings") {
            rate = 5;
            } 
     
     else if (type == "Fixed") {
    if (months >= 6 && months <= 11) {
      rate = 7;
    } 
    
    else if (months >= 12 && months <= 23) {
      rate = 8;
    } 
    
    else if (months >= 24) {
      rate = 10;
    } 
  }

  let interest = (deposit * rate * months) / (100 * 12);
  let finalBalance = deposit + interest;

  console.log("Interest:" + interest);
  console.log("Final Balance: LKR " + finalBalance);
}