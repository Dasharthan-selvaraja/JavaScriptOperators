let balance = 10000;
let amount = 350000;
let status = "active";
let limit = 200000;

if ( status != "active") {
    console.log("Account is not active");
}
else if (amount <= 0) {
    console.log("Invalid withdrawal amount");
}

else if (amount > limit) {
    console.log("Withdrawal amount exceeds daily limit");
}
else if (amount > balance) {
    console.log("Insufficient balance");}

    else {
        balance = balance - amount;

        console.log("withdrawl successful " + balance);

        if (balance < 1000) {
            console.log("low balance ")
        }
    }