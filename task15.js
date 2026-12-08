
let salary = 15000;
let serviceYear = 10;
let rating = 5;
let attendance = 70;

let bonus = 0;

if (attendance < 80) {
    bonus = 0;  

} else {

    if (serviceYear > 10) {
        bonus = 20;
    }
     else if (serviceYear > 5) {
        bonus = 10;
    }

    if (rating == 5) {
        bonus = bonus + 10;
    }

    if (attendance > 95 && rating == 5) {
        bonus = bonus + 5;
    }
}

let totalBonus = salary * bonus / 100;
let finalSalary = salary + totalBonus;

console.log("Total Bonus: " + totalBonus);
console.log("Final Salary: " + finalSalary);