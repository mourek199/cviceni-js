// console.log("Skript funguje!");
// const test = 100;
// const project = 70;
//
// if ((project < 0 || project >100) || (test < 0 || project > 100)){
//     console.log("neplatna data kamarade")
// }
//
// let totalScore = (test*0.7 + project*0.3);
// let grade;
// console.log(totalScore)
//
// switch (true){
//     case totalScore > 90 : grade = 1;
//     break
//     case totalScore > 75 : grade = 2;
//     break
//     case totalScore > 60 : grade = 3;
//     break
//     case totalScore > 50 : grade = 4;
//     break
//     default : grade = 5;
// }
// console.log("total score: "+ totalScore + "% , znamka: " + grade)

// const ticketType = prompt("Zadej typ jízdenky (30min, 90min, 24hod):");
// let ticketPrice = 0
//
// switch (ticketType){
//     case "30min" : ticketPrice = 30;
//     break;
//     case "90min" : ticketPrice = 40;
//     break;
//     case "30min" : ticketPrice = 120;
//     break;
//     default: ticketPrice = 0;
//     console.log("neplatny typ jizdenky");
//     break
// }
//
// console.log(ticketPrice);
//
// if (ticketPrice > 0){
//     const age = Number(prompt("Zadej věk cestujícího:"));
//     if (age <= 15){
//         ticketPrice = 0;
//     }
//     console.log("jizdenka " + ticketType + ", konecna cena:" + ticketPrice)
// }

// console.log("Script is running!");
//
// let basePrice = Number(prompt("Zadej cenu bez DPH:"));
// const vatRate = 21;
//
// basePrice = basePrice + vatRate;
// console.log("Cena s DPH:", basePrice);
//
// const extraItems = prompt("Kolik dárkových poukazů chceš přidat? (0 = žádný):");
//
// if (extraItems === 0) {
//     console.log("Objednávka bez dárkových poukazů.");
// } else if (extraItems === "") {
//     console.log("Nebyl zadán žádný počet poukazů.");
// } else {
//     console.log("Počet dárkových poukazů:", extraItems);
// }

let balance = 5000;
const amount = Number(prompt("zadej castku k vybrani z bankomatu"));
if ((!Number.isNaN(amount) && amount >= 0)){
    if ((amount % 200 == 0)){
        if ((amount < balance)){
            balance -= amount;
        }
        else{"nemuzes vybrat vic penez nez mas na ucte..."}
    }
    else{
        console.log("takhle to nepujde kamarade. hodnota neni delitelna 200")
    }
}
else{
    console.log("Neplatne cislo kamarade")
}
console.log(amount)
console.log(balance);