let packageName = "zoom";
let usage = 102;
let limit = 101;

let percentage = usage / limit * 100;

console.log("package Name: " + packageName);
console.log("usage percentage: " + percentage);

if(percentage < 50){
    console.log("normal");
}
else if (percentage <= 80) {
    console.log("warning");
}

else {
    console.log("critical warning");
}

if(usage > limit){
    let extra = usage - limit;
    let charge = extra * 100;

    console.log("additional usage: " + extra );
    console.log("extra charge: lkr-" + charge);
}

else{
    console.log("no extra charge");
}