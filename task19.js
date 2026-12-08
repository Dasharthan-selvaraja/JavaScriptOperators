let age = 40;
let temperature = 70;
let heartRate = 66;
let oxygen = 55;

if(oxygen < 90 || temperature >= 40 || heartRate < 60 || heartRate > 130 ) {
    console.log("Emergency");
}
else{

    if(oxygen < 90 || temperature >= 38 || heartRate < 60 || heartRate >100) {
        console.log("high priority");
    } 
    else {

        if (age >= 65){
            console.log("high priority");
        } 
        else {
            console.log("normal priority");
        }
    }

}
