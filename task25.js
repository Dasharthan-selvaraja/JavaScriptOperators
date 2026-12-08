let username = "admin";
let password = "1234";
let status = "active";
let attempts = 5;


let correctUsername = "admin";
let correctPassword = "1234";

if (attempts >= 3) {
    console.log("Account Locked");
} 
else if (status != "Active") {
    console.log("Account is not active");
}
 else if (username == correctUsername && password == correctPassword) {
    console.log("Welcome");
}
 else {

    attempts = attempts + 1;
    console.log("Incorrect username or password");

    if (attempts >= 3) {
        console.log("Account Locked");
    }
}