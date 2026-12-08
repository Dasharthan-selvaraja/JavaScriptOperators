let marks1 = 90
let marks2 = 30
let marks3 = 95


let totalMarks = marks1 + marks2 + marks3;
let average = totalMarks / 3;

console.log("Total Marks: " + totalMarks);
console.log("Average Marks: " + average);

let result = "fail";


if (marks1 <= 35 || marks2 <= 35 || marks3 <= 35) {
    console.log("Fail");
}

    else if (average >= 75) {
        result = "Distinction";
    } 


    else if (average >= 60) {
        result = "Credit";
    }


    else if (average >= 50) {
        result = "Pass";
    }

    else {
    result = "Fail";
    }





if (marks1 >= 90 && marks2 >= 90 && marks3 >= 90){
    console.log("excellent");
}
