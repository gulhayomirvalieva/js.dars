// alert("helo");
// let a = prompt('a sonini kiriting')
// if (a > 0){
//     document.writeln(a + "soni musbat")
// }else {
//     document.writeln(a + "soni manfiy")
// }
// let jins = prompt('jinsingizni kiriting')
// let name = ""
// if (jins == 'erkak') {
//     name == "1.jpg"
// }else if (jins == 'ayol'){
//     name = '2.jpg'
// }else {
//     name = ''
// }
// document.writeln("<img src='" + name +"'>")

// let a = prompt("hafta nomerini kiriting...")
// a*= 1
// let name = "";
// switch (a) {
//     case 1:
//         name = "dushanba"
//         break
//     case 2:
//         name = "seshanba"
//         break
//     case 3:
//         name = "chorshanba"
//         break
//     case 4:
//         name = "payshanba"
//         break
//     case 5:
//         name = "juma"
//         break
//     case 6:
//         name = "shanba"
//         break
//     case 7:
//         name = "yakshanba"
//         break
//         default:
//             name = 'bunday hafta nomeri yoq'
// }
// console.log('hafta kuni' + name);

// let son1 = prompt('1-son ...')
// let son2 = prompt('2-son ...')

// son1 *= 1
// son2 *= 1

// let amal = prompt('amalni kiriting...')
// let sum = 0
// switch (amal) {
//     case "+":
//         sum = son1 + son2
//         break
//     case "-":
//         sum = son1 - son2
//         break
//     case "*":
//         sum = son1 * son2
//         break
//     case "/":
//       if (son2 == 0) {
//         sum = ' 0 ga bolish mumkin emas'
//       }else{
//         sum = son1 / son2
//       }
//         break
//         default:
//             sum = ' bunday amal mavjud emas'
// }
// document.writeln("<h1> natija " + sum + "</h1>")

// for (let i = 0; i < 14; i++) {
//     document.writeln("hello js")
// }
// let k = prompt("k sonni kiriting...")
// let n = prompt("n sonni kiriting...")
//  k *= 1
//  n *= 1
//  for (let i = 1; i <= n; i++) {
// document.writeln(i + "-" + k + "<br>")
//  }

// let kg = 10000
// let sum = 0
// for (let i = 1; i <= 10; i ++ ){
//     sum = (i / 10) * kg
//     document.writeln(
//         i / 10 + "kg konfet narxi +" + "<strong>" + sum + "</strong> <hr>"
//     )
// }

// for (let i =12; i <= 20; i += 2){
//     console.log(i / 10 + " ");

// // }
// let n = 10
// let sum = 0
// for (let i = 1; i <= n; i++) {
//     sum += 1 / i
// }
// console.log(sum);

// let n = 20
// for (let i = n; i >= 0; i--) {
//     document.writeln(i + "<br>")
// }

// let n = 20;
// for (let i = 0; i < 10; i++) {
//     if ( i )
//   document.writeln(i + "<br>");
// }

// let n = 50
// for (let i = 1; i <= n; i++) {
//     if ( i % 5 == 0)
//         continue
//     document.writeln(i + "")
// }

// let n = 50;
// for (let i = 1; i <= n; i++) {
//   if (i % 5 == 0)
//     if (i % 10 == 0) {
//     } else continue;
//   document.writeln(i + "");
// }

// let n = 5
// let sum = 1
// for (let i = 1; i <= n; i ++) {
//     sum *= i
//     document.writeln( sum + "<br>")
// }

// let n = 5;
// let sum = 1;
// let s = 0;
// for (let i = 1; i <= n; i++) {
//   sum *= i;
//   s += sum;
// }
// alert(s);

// let a = 10

// for (let i = 1; i <= a; i++) {
//     for (let d = 1; d <= i; d++) {
//         document.writeln(i +" ")
//     }
// }