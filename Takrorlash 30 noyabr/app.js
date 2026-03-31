// 1 - misol

// Berilgan massivdagi eng katta qiymatga ega bo'lgan elementni ekranga chiqaruvchi dastur yozing

const numbers = [6, 51, 7, 63, 37, 254, 125, 12];
let max = numbers[0];
let min = numbers[0];
let sum = numbers[0];
for (let i = 1; i < numbers.length; i++) {
  if (numbers[i] > max) {
    max = numbers[i];
  }
  if (numbers[i] < min) {
    min = numbers[i];
  }
  sum += numbers[i];
}
console.log('max', max);
console.log('min', min);
console.log('sum', sum);

// 2 - misol

// Ternary operatoridan foydalanib mijozni do'konga a'zo ekanligini tekshiring. Bunda agar mijoz do'kon a'zosi bo'lsa unga beriluvchi chegirma 20% aks holda 5% bo'lishi kerak.

// let isMember = confirm('siz dokonga azomisiz ?')
// ternary operatori
// let discount = isMember ? 20 : 5;
// console.log(`Chegirma: ${discount}%`);

// 3 - misol

// let isOpen = false;
// !!isOpen  ning qiymati qanday bo'ladi?
// !!isOpen  ning qiymati false qanday bo'ladi?

// 4 - misol

// Quyidagi kod ishlatilsa, Console ga 4 chiqariladi?
// let a;
// let b = null;
// let c = undefined;
// let d = 4;
// let e = 'five';

// let f = a || b || c || d || e;
// console.log(f)

// 5 - misol

// Soat 6 dan 12 gacha bo'lsa, Console'ga "Xayrli tong";
// Soat 12 dan kechki 18 gacha bo'lsa, Xayrli kun;
// Aks xolda, "Xayrli kech" chiqarilsin
/*
let hour = new Date().getHours();

if (hour >= 6 && hour < 12) {
  console.log(`xayirli tong`);
} else if (hour >= 12 && hour < 18) {
  console.log(`xayirli kun`);
} else {
  console.log(`xayirli kech`);
}*/

// 6 - misol

// Ikkita sondan kattasini chiqarib beradigan funksiya yozing.

// const findMax = (a, b) => (a > b ? a : b);
// const max = findMax(14, 15);
// console.log("max:", max);

// 7 - misol

// Agar rasmni widthi height dan katta bo'lsa true qaytarsin, aks holda false.

// let widht = +prompt(`Rasmni width ni kiriting`);
// let height = +prompt(`Rasmni height ni kiriting`);

// const checkWidth = (w, h) => w > height;

// const result = checkWidth(widht, height);
// console.log(result);

// 8 - misol

// 1 dan 100 gacha bo'lgan tub sonlarni chiqarib beruvchi funksiya yozing

// let number = +prompt("raqamlar kiriting");
// function isPrime(num) {
//   if (num == 2) return true;
//   for (let i = 2; i < num; i++) {
//     if (num % i == 0) return false;
//   }
//   return true;
// }
// function primeNumbers(n) {
//   for (let i = 2; i <= n; i++) {
//     if (isPrime(i)) {
//       console.log(i);
//     }
//   }
// }
// primeNumbers(number);

// 12 - misol

// ushbu arraydagi stringni indexni toping

// const myArray = [[false, true], [1, 2], 99, "yaxshi"];

// const index = myArray.findIndex((data) => {
//   return typeof data === "string";
// });
// console.log(index);
