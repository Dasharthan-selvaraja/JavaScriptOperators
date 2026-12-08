let age = 23;
let qualification = "A/L";
let experience = "yes";
let budget = 40000;

let fee = 0;

if (age < 16) {
    console.log("Rejected");
} 
else if (qualification == "A/L" && experience == "Yes") {
    console.log("Advanced Programming");
    fee = 30000;
} 
else if (qualification == "A/L") {
    console.log("Beginner Programming");
    fee = 20000;
}
 else if (qualification == "O/L" && age >= 18) {
    console.log("Basic Programming");
    fee = 10000;
} 
else {
    console.log("Not eligible");
}



if (fee > 0) {
    if (budget >= fee) {
        console.log("Budget is enough");
    } 
    else {
        console.log("Budget is not enough");
    }
}