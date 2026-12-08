let attendance = 80;
let assignment = 21;
let fee = "yes";
let status = "active";

if (attendance >= 75 && assignment >= 80 && fee == "Yes" && status == "Active") {
    console.log("You are allowed to sit the exam");
} 
else {
    console.log("You are not allowed to sit the exam");

   
    if (attendance < 75) {
        console.log("Reason: Attendance is below 75%");
    }

    if (assignment < 80) {
        console.log("Reason: Assignment completion is below 80%");
    }

    if (fee != "Yes") {
        console.log("Reason: Exam fee is not paid");
    }

    if (status != "Active") {
        console.log("Reason: Account is not active");
    }
}