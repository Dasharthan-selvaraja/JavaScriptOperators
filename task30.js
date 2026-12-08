let balance = 500;
let type = "Transfer";
let amount = 100000;
let status = "Active";
let count = 5;

if (status != "Active") {
    console.log("Rejected: Account is not active");
} 
else if (!(amount > 0)) {
    console.log("Rejected: Invalid amount");
}
 else if (type == "Deposit") {

    if (amount > 500000) {
        console.log("Pending: Verification required");
    } else {
        balance = balance + amount;
        console.log("Deposit successful");
    }

} else if (type == "Withdraw") {

    if (count >= 5) {
        console.log("Rejected: Daily transaction limit reached");
    } else if (amount > balance) {
        console.log("Rejected: Insufficient balance");
    } else {
        balance = balance - amount;
        console.log("Withdrawal successful");

        if (balance < 1000) {
            console.log("Warning: Balance is below LKR 1,000");
        }
    }

} else if (type == "Transfer") {

    let totalAmount = amount + 100;

    if (totalAmount > balance) {
        console.log("Rejected: Insufficient balance");
    } else {
        balance = balance - totalAmount;
        console.log("Transfer successful");
    }

} else {
    console.log("Rejected: Invalid transaction type");
}

console.log("Updated Balance: " + balance);