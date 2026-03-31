// global scope - global scope da elon qilinga ozgaruvchilardan hamma joyda foydalasnsa boladi

// let ism = "Anvar"
// let age = 19;

// block scope - block scope da elon qilingan ozgaruvchilarni tashqarida (global scope) da foydalansa bolmaydi
// if (age > 18) {
//     let ism = "Yunusxon"
//     console.log(ism);

// }

// scope - bu hudud

//  1. Global scope - umumiy elon qilinadi
//  2. bloc scope - {ichida elon qilinadi}
//  3. function scope-(Local scope) - funksiya ichida elon qilinadi

// goloba scope
/* let car = "AUDI";
console.log(`${car} - global scopeda`);


// block scope
{
  let price = 1555;
  console.log(`${car} - block scope ichida`);
  console.log(`${price} - block scope ichida`);
}
// function scope
function info() {
  let color = "black";
   console.log(`${car} - function scope ichida`);
//    console.log(`${price} - function scope ichida`); // ishlamaydi
//    console.log(`${color} - function scope ichida`); // ishlamaydi
}

info()

//    console.log(`${price} - global scope ichida`); // ishlamaydi
//    console.log(`${color} - global scope ichida`); // ishlamaydi
*/

////////////////////////////////////////////
//////////////Hosting///////////////////// malumotlar tepaga qarb intilishi
///////////////////////////////////////////
// 1 let

// console.log(ism) ishlamaydi;
// let ism = "Anvar";

// console.log(ism);

// ism = "Komil";

// console.log(ism);
//  2. const

// console.log(year); ishlamaydi

// const year = 1999;

// console.log(year);

// 3 var

// console.log(car); //undefined

// var car = "BMW"

// console.log(car);

// car = "KIA"
// console.log(car);

// 4.function

// sayHello(); ishlaydi

// function sayHello() {
//   console.log("hello");
// }
// sayHello();

//  xulosa
// 1. let va const orqali elon qilingan ozgaruvchilarni faqat ularni elon qilib bolgandan song ishlatiladi undan avval ishlatib bolmaydi.
// 2 var orqali elon qilinga ozgaruvchilarni elon qilishdan avval ishlatilsa undefined qiymat beradi.
//  3. function kalit sozlari orqali elon qilinga ozgaruvchilarni elon qilishdan avval ishlatsa boladi xatolik bermaydi.

///////////////////////////////////////////////
/////////////closure//////////////////////////
//////////////////////////////////////////////
// malumotni avval ozidan qidiradi topa olmasa tashqi scopedan qiliradi undan ham topmasa xotolik chiqadi
let ism = "Anvar";
let familiya = "komilov";
let age = 24;
let isFollower = true;

if (isFollower) {
  let ism = "Yunusxon";
  let familiya = "Yusubjonov";
  let hobby = "football";

  function info() {
    let age = 15;
    console.log(`${ism} ${familiya} ${ege} yoshda. hobbysi- ${hobby}`);
  }
  info();
}
