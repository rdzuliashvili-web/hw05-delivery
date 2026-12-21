/* delivery.js - მონაცემების ( შეკვეთის ჯამი, მანძილი, წევრია თუ არა) გამოთვლა
* Rules:
* 1) წევრებისთვის მიტანა უფასოა
* 2)50 ლარის და უფრო დიდი შეკვეთის შემთხვევაში მიტანა უფასოა
* 3)სხვა შემთხვევაში : 3 ლარი + 0.5 ყოველ კილომეტრზე
*/

// data
let orderTotal = 45;
let distanceKm = 10;
let isMember = false;

// calculation
const baseFee = 3;
const parKmFee = 0.5;
let deliveryFee = baseFee + parKmFee * distanceKm;

// decision
let isFree ;
if ( isMember || orderTotal >= 50) {
    isFree = true;
    deliveryFee = 0
} else { 
    isFree = false;
}

// result
if (isFree) {
    console.log ( `შეკვეთა ${orderTotal} ლარის , მაძლი ${distanceKm}კმ - მიტანა უფასოა!`);
} else { 
    console.log (` შეკვეთა ${orderTotal} ლარის , მანძილი ${distanceKm} კმ - მიტანის საფასურია ${deliveryFee} ლარი.`);
}