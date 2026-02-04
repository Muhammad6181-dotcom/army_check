var name = prompt("enter name:")
var age = prompt("enter age:")
var gender = prompt("enter gender:")


var a = "erkak" 
var b = "ayol"
var c = "yes"
var d = "no"

var question = null
if (gender === a) {
   question = prompt("enter Did you go to the army?");
}

if (age >= 18 && age <= 28 && gender == a && question == d) {
    console.log("armiyaga borishengiz kerak");
}else if (age >= 18 && age <= 28 && gender == a && question == c) {
    console.log("armiyaga borgansz qayta bora olmaysz");
} else if (age < 18 || age > 28 ) {
    console.log("yoshengiz mos emas bora olmasz");
} else if (gender === b) {
    console.log("ayollar armiyaga chaqirilmaydi");
} 







// if (reslut > 18 && reslut < 60) {
//     console.log("sizga energitik sotamiz");
// } else {
//     console.log("sizga energitik sotemiz");
    
// }