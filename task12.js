

let salary = 500000;
let hours = 8;
let category = "staf";

let overTime = hours * 500;
let allowance = 0;
let tax = 10000;

if (salary > 100000){
    allowance = salary * 0.2;
}

if (salary > 200000){
    tax = salary * 0.1;
}

let grossSalary = salary + overTime + allowance;
let netSalary = grossSalary - tax;

console.log("category : " + category);
console.log("grossSalary : " + grossSalary );
console.log("tax : " + tax);
console.log("netSalary : " + netSalary);


