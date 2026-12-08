
// let price = 25000;
// let quantity = 0;
// let memberShip = "premium";
// let location = "kalmunai";

// let subTotal = price * quantity;
// let delivery = 500;
// let discount = 0;


    
//         if (subTotal > 20000  ){
//             delivery = 0;
//         }

//         else{
//             delivery;
//         }

//         if (memberShip == "premium"){
//             discount = subTotal * 0.1
//         }

//         let finalBill = subTotal - discount + delivery;

//         console.log("subtotal :" + subTotal);
//         console.log("delivery :" + delivery);
//         console.log("discount :" + discount);
//         console.log("final bill :" + finalBill);

//         if (finalBill > 50000){
//             console.log("manger requset")
//         }

//         else {
//             console.log("order success")
//         }

//         if (quantity <=0){
//     console.log("invalid quantity");
// }


let price = 25000;
let quantity = 5;
let memberShip = "premium";
let location = "kalmunai";

let subTotal = price * quantity;
let delivery = 500;
let discount = 0;

if (quantity <=0){
    console.log("invalid quantity");
}
    else {
        if (subTotal > 20000  ){
            delivery = 0;
        }

        else{
            delivery;
        }

        if (memberShip == "premium"){
            discount = subTotal * 0.1
        }

        let finalBill = subTotal - discount + delivery;

        console.log("subtotal :" + subTotal);
        console.log("delivery :" + delivery);
        console.log("discount :" + discount);
        console.log("final bill :" + finalBill);

        if (finalBill > 50000){
            console.log("manger requset")
        }

        else {
            console.log("order success")
        }



    }




    