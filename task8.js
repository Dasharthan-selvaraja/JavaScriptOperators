let age1 = 45;
let salary1 = 100000;
let payments = 500000;
let loan = 30000;

if (age1 < 21 && age1 > 60) {
    console.log("Loan Rejected: Age not eligible");
}
else if (salary1 < 50000) {
    console.log("Loan Rejected: Salary too low");
}
else if (payments <= salary1 * 0.40) {
    console.log("Loan Rejected: Existing payments too high");
}
else if (salary1 > 150000) {
    console.log("Premium Loan");
}
else if (salary1 > 75000) {
    console.log("Standard Loan");
}
else {
    console.log("Basic Loan");
}




let age = 45;
let salary = 100000;
let loanPayments = 30000;
let loanAmount = 500000;

if (age >= 21 && age <= 60) {
  if (salary >= 50000) {
    if (loanPayments <= salary * 0.4) {
      

      if (salary > 150000) {
        console.log("Premium Category");
      } else if (salary > 75000) {
        console.log("Standard Category");
      } else {
        console.log("Basic Category");
      }
    } else {
      console.log("Existing Loan Payments Exceed 40%");
    }
  } else {
    console.log("Salary Must Be At Least LKR 50,000");
  }
} else {
  console.log("Age Must Be Between 21 and 60");
}
