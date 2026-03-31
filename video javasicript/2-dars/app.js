// array
// let n = prompt("son ...")
//  n *= 1
//  let fak = 1
//  let sum = 0

//  for (let i = 1; i <= n; i++) {
//     fak *= i
//     sum += fak
//  }
//  console.log(sum);

// let n = prompt("son ...");

// function daraja(a) {
//     a *= 1
//     let sum = Math.pow(a,3)
//     return sum
// }
// let son = prompt("son...")
// document.writeln(daraja(son))

// function daraja(a,b) {
//     a *= 1;
//     b *= 1;
//     let sum = Math.pow(a,b)
//     return sum
// }
// document.writeln(daraja(5,4))

// function amal(son1, son2, a) {
//   son1 *= 1;
//   son2 *= 1;
//   let sum = 0;
//   switch (a) {
//     case "+":
//       sum = son1 + son2;
//       break;
//     case "-":
//       sum = son1 - son2;
//       break;
//     case "*":
//       sum = son1 * son2;
//       break;
//     case "/":
//       if (son2 == 0) sum = " 0 ga bo'lib bo'lmaydi";
//       else sum = son1 / son2;
//       break;
//       default:
//       sum = ' bunday amal mavjud emas'
//   }
//   return sum;
// }

// let a = prompt ("son...")
// let b = prompt ("son...")
// let d = prompt ("amal...")
// document.writeln( amal(a,b,d));

// let a =[ 15, 25, 35, -15, -45,-55]

// for (let i = 0; i < a.length; i++){
//     if (i % 2 == 1){
//         console.log(a[i]);
//     }
// }
// let n = prompt('son kiriting')
// n *= 1
// let array = []
// for (let i = 0; i < n; i++){
//     array[i] = Math.floor(Math.random() * 10)
// }
// console.log(array);

// let a = [ "a", 'b', "c", 'd','e','g','h']

// let son = Math.floor(Math.random() * 7)
// console.log(son);
// document.writeln(a[son])

// function array() {
//     let a = ["a", "b", "c", "d", "e", "g", "h"];
//     let son = Math.floor(Math.random() * 7);
//     return a[son]
// }
// document.writeln(array())

// let a = ["a", "b", "c", "d", "e", "g", "h"];
// let son = a.length - 1
// alert(a[son])

// let a = ["a", "b", "c", "d", "e", "g", "h",'p', 'q','t'];
// let sum = 0;
// let n = prompt("son kirit");

// for (let i = 1; i <= n; i++) {
//   for (let d = 1; d <= i; d++) {
//     if (i % d == 0) {
//       sum++;
//     }
//   }
//   if (sum == 2) {
//     console.log(i + "-" + a[i]);
//   }
//   sum = 0;
// }

// let sum = 0;
// let n = prompt("son kirit");

// for (let i = 1; i <= n; i++) {
//   for (let d = 1; d <= i; d++) {
//     if (i % d == 0) {
//       sum++;
//     }
//   }
//   if (sum == 2) {
//     console.log(i + "");
//   }
//   sum = 0;
// }

// function array() {
//   let n = prompt("indexni kiriting...");
//   n *= 1;
//   let A = [];
//   let sum = 0;
//   for (let i = 0; i < n; i++) {
//     A[i] = Math.floor(Math.random() * 100);
//     sum += A[i];
//   }
//   return sum;
// }
// console.log(array());
