let experience = 5;
let score = 80;
let attendance = 75;
let projects = 10;

if (experience >= 2 && score >= 75 && attendance >= 90 && projects >= 5) {

    if (score > 90) {
        console.log("Senior Promotion");
    }
     else if (score > 80) {
        console.log("Team Leader Promotion");
    } 
    else {
        console.log("Junior Promotion Eligible");
    }

}
 else {
    console.log("Not Eligible for Promotion");
}