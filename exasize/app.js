// 1 - misol////////////////////////////////////////////////////////////////////////////////

// Berilgan massivdagi eng katta qiymatga ega bo'lgan elementni ekranga chiqaruvchi dastur yozing
// Eng katta qiymatni topish uchun Math.max() funksiyasidan foydalanamiz
const numbers = [16, 20, 332, 45, 67];
// 1-usul
// function findMax(data) {
//     return Math.max(...data)
// }
// const max = findMax(numbers)
// console.log(numbers);

// 2- usul
// function findMax(data) {
//   data.sort((a, b) => b - a);
//   return data[0];
// }
// const max = findMax(numbers)
// console.log(max);

//  3- usul
// let max = numbers[0]

// for (let i= 1; i < numbers.length; i++) {
//     if (numbers[i] > max) {
//         max = numbers[i]
//     }
// }
// console.log(max);

// 2 - misol////////////////////////////////////////////////////////////////////////////////////

// Ternary operatoridan foydalanib mijozni do'konga a'zo ekanligini tekshiring. Bunda agar mijoz do'kon a'zosi bo'lsa unga beriluvchi chegirma 20% aks holda 5% bo'lishi kerak.

//  1- usul

// let member = false;
// let discount;

// if (member) {
//   discount = 20;
// } else {
//   discount = 5;
// }

// console.log(`Beriladigan chegirma: ${discount}%`);

// 2- usul

// const mijoz = mijozlar => mijozlar ? 20 : 5;
// let discount = mijoz(true);
// console.log(`Beriladigan chegirma: ${discount}%`);

// 3 -usul

// let mijoz = prompt("Do'konga a'zo misiz? (ha/yo'q)") === "ha" ? 20 : 5;

// alert(`sizga beriladigan chegirma: ${mijoz}%`);

// 3 - misol/////////////////////////////////////////////////////////////////////////////////////

// let isOpen = false;
// !!isOpen  ning qiymati qanday bo'ladi?

// javob
// console.log(isOpen); ///false boladi

// 4 - misol/////////////////////////////////////////////////////////////////////////////////

// Quyidagi kod ishlatilsa, Console ga nima chiqariladi?
// let a;
// let b = null;
// let c = undefined;
// let d = 4;
// let e = 'five';

// let f = a || b || c || d || e;
// console.log(f);
//  javob
//  0 dan sanab index ni chiqaradi yani 4 chiqadi

// 5 - misol

// Soat 6 dan 12 gacha bo'lsa, Console'ga "Xayrli tong";
// Soat 12 dan kechki 18 gacha bo'lsa, Xayrli kun;
// Aks xolda, "Xayrli kech" chiqarilsin

// 6 - misol

// Ikkita sondan kattasini chiqarib beradigan funksiya yozing.
//  1- usul
// function kattasiniTop(a,b) {
// if (a > b) {
//     return a;
// }
//  else {
//    return b;
// }
// }
// console.log(kattasiniTop(28, 90));
// console.log(kattasiniTop(88, 20));
// console.log(kattasiniTop(82, 70));

// 2- usul
// function kattasiniTop(a, b) {
//   return Math.max(a, b);
// }

// console.log(kattasiniTop(5, 10)); // 10
// console.log(kattasiniTop(15, 12)); // 15
// console.log(kattasiniTop(8, 8));  // 8

// 7 - misol

// Agar rasmni widthi height dan katta bo'lsa true qaytarsin, aks holda false.
// //  1- usul
// function rasm (widthi, height) {
//     return widthi > height
// }
// console.log(rasm(400, 5000)); // false
// console.log(rasm(6000, 5000)); // true
// console.log(rasm(400, 400)); // false

//  2- usul

// function rasmKattaligi(width, height) {
//   return width > height ? true : false;
// }

// console.log(rasmKattaligi(1920, 1080)); // true
// console.log(rasmKattaligi(1080, 1920)); // false
// console.log(rasmKattaligi(1000, 1000)); // false

// 8 - misol

// 1 dan 100 gacha bo'lgan tub sonlarni chiqarib beruvchi funksiya yozing
//   1- usul
// function tubSonlar() {
//   for (let i = 2; i <= 100; i++) {
//     let tub = true;

//     // Sonni 2 dan i-1 gacha bo'lgan sonlarga bo'lib tekshiramiz
//     for (let j = 2; j <= Math.sqrt(i); j++) {
//       if (i % j === 0) {
//         tub = false;
//         break;
//       }
//     }

//     // Agar son tub bo'lsa, uni chiqaramiz
//     if (tub) {
//       console.log(i);
//     }
//   }
// }

// Test
// tubSonlar();

//  2- usul
// function tubSonlar() {
//   for (let i = 2; i <= 100; i++) {
//     let tub = true;
//     for (let j = 2; j < i; j++) {
//       if (i % j === 0) {
//         tub = false;
//         break;
//       }
//     }
//     if (tub) {
//       console.log(i);
//     }
//   }
// }

// // Test
// tubSonlar();

// 9 - misol

// natija nima chiqadi

// console.log(5 / 'hello');
//  javob
//    'hello' — bu string turidagi qiymat. JavaScriptda matematik operatsiyalarni bajarishda stringlarni raqamlarga aylantirishga harakat qiladi.
// 'hello' ni raqamga aylantira olmaydi, chunki 'hello' raqam sifatida ishlatilishi mumkin emas.
// Shuning uchun, bu holatda JavaScript 'hello' ni NaN (Not-a-Number) ga aylantiradi.
// NaN — bu raqam bo'lmagan qiymatni ifodalovchi maxsus qiymatdir va matematika operatsiyalarida noto'g'ri natija sifatida ko'rsatiladi.

// console.log(5 * '10' + "Infinity");
// javob
// 5 ni 10 ga kopaytirib "infinity" ni qoshib qoyadi va 50Infinity chiqadi
// console.log(5 + 'Infinity');
// javob
//  5Infinity
// console.log(5 / 0);
// javob

// console.log(0 / 5);
// javob 0 boladi chunki har qanday sonni  0 ga bolsa 0 boladi

// 10 - misol

// Array ichidagi ismlarning oxiriga bek qo'shimchasini qo'shing. va console ga chiqaring
// 1- uslu
// const ismlar = ["Abror", "Sarvar", "Kamron"];

// const yangilanganIsmlar = ismlar.map((isim) => isim + "bek");

// console.log(yangilanganIsmlar);

// 2-usul
// const ismlar = ["Abror", "Sarvar", "Kamron"];

// const yangilanganIsmlar = [];

// for (let i = 0; i < ismlar.length; i++) {
//   yangilanganIsmlar.push(ismlar[i] + "bek");
// }

// console.log(yangilanganIsmlar);

// 11 - misol

// const ismlar = ["abror", "sardor", "sarvar", "kamron"];

// Array ichidagi ismlarni birinchi harfini kattaga harfga aylantirib, yangi array hosil qiling.
// const ismlar = ["abror", "sardor", "sarvar", "kamron"];
// const yangilanganIsmlar = ismlar.map(
//   (isim) => isim[0].toUpperCase() + isim.slice(1)
// );

// console.log(yangilanganIsmlar);
// map() metodi orqali har bir ismni qayta ishlaymiz va yangi massivni yaratamiz.
// isim[0].toUpperCase() — ismdagi birinchi harfni katta qilish.
// isim.slice(1) — ismdagi qolgan harflarni o'zgartirmasdan olish (birinchi harfdan keyingi qism).

// 12 - misol

// ushbu arraydagi stringni indexni toping

// const myArray = [[false, true], [1, 2], 99, "yaxshi"];
// const index = myArray.indexOf("yaxshi");
// console.log(index);

// 13 - misol

// Array ichidagi faqat arraylarni elementlarini ajratib oling.
// Kutilayotgan natija: [1, 2, 3, 4, 5, 6]

// const data = [[1, 2, 3], "qizil", [4, 5, 6], true, false];

// 14 - misol

// Array ichidagi
// [null, 0, "", false, undefined, NaN]
// qiymatlarini ajratib oladigan code yozing.

// const checkData = [null, "false", 0, 99, false, undefined, "", NaN, "0"];

// 15 - misol

// Berilgan qiymat: 'samarqand'
// Kutilayotgan qiymat: 'dnaqramas' => elementlarni teskari qilib beradigan code yozing.

// 16 - misol

// Prompdan kiritilgan istalgan so'zlarni, misol uchun.
// Kiritiladi: "AsSalomu AlAyKUM YaxShimisiz" so'zi kiritilgan bo'lsa, Uni:
// Javob: "aSSALOMU aLAYKUM yAXSHIMIZ" ko'rinishida qaytaring.

// 17 - misol

// Arraydagi Natural raqamlarni yig'indisini topadigan code yozing.

// const numbers = [-1, 87, 4, 3.1, -5.5, Infinity, 0, 0.9];

// checking number is natural number
// (n >= 0.0) && (Math.floor(n) === n) && n !== Infinity

// 18 - misol

// Promptdan kiritilgan stringlar ichidagi "a" harfi necha marta ishtirok etganini aniqlaydigan code yozing.
// "Qalesiz yaxshimisiz ? Yaxshimi ishlar ?" - nechta "a" harfi qatnashganini toping

// javob
// let text = prompt("yaxshimisiz?");
// let count_a = (text.toLowerCase().match(/a/g) || []).length;
// console.log(`"a" harfi ${count_a} marta ishtirok etgan.`);

// print(f"'a' harfi matnda {count_a} marta qatnashgan.")

// 19 - misol

// Berilgan: [21.1, "Roziya", "array", ["I am array"], null, true, 214]
// array berilgan. uni:
// Natija: ["number", "string", "string", "object", "object", "boolean", "number"]
// ko'rinishida qaytaring.
const ismlar = [21.1, "Roziya", "array", ["I am array"], null, true, 214];
// 20 - misol

// Kiritlgan text ni nechta elementdan iboratligini aniqlovchi code yozing. length dan "FOYDALANMANG".

// const word = "Uzbekistan";

// 21 - misol

// Arrayning berilgan: [1, 2, 3, 4, 5] uning ichidagi elementlariga o'z index(position) raqamini qo'shib yangi array hosil qiling.
// Natija: [1, 3, 5, 7, 9] bo'lsin.

// 22 - misol

// functionga array kiritsak u array ichidagi raqamlarni teskari ishorasiga aylantirib bersin.
// [1, 2, 3, 4, 5] => [-1, -2, -3, -4, -5]
// [1. -2, 3, -4, 5] => [-1, 2, -3, 4, -5]

///////////////////////////////////////////////
// const names = ["abror", "anvarbek", "sarvar", "kamronbek"];

// Funksiya: Ismlar ustida ishlash
// function processNames(names) {
//   return names.map((name) => {
// if (name.endsWith("bek")) {
//   return name.charAt(0).toUpperCase() + name.slice(1).toLowerCase();
// } else {
//       return name.charAt(0).toUpperCase() + name.slice(1).toLowerCase() + "bek";
//     }
//   });
// }

// Natijani olish
// const updatedNames = processNames(names);
// console.log(updatedNames);
// ["Abrorbek", "Anvarbek", "Sarvarbek", "Kamronbek"]

///////////////////////////////////////////////////

// Tovarlar ro'yxati (har biri nomi va narxi bilan)
// const products = [
//   { name: "Olma", price: 5000 },
//   { name: "Banan", price: 8000 },
//   { name: "Anor", price: 10000 },
//   { name: "Shaftoli", price: 7000 },
// ];

// Umumiy narxni hisoblash funksiyasi
// function calculateTotalPrice(items) {
//   return items.reduce((total, item) => total + item.price, 0);
// }

// Umumiy narxni hisoblash
// const totalPrice = calculateTotalPrice(products);

// console.log(`Barcha tovarlarning umumiy narxi: ${totalPrice} so'm`);
// Natija: Barcha tovarlarning umumiy narxi: 30000 so'm

///////////////////////////////////////////////

// Mahsulotlar ro'yxati
// const products = [
//   { name: "Samsung Galaxy S21", category: "smartphone", price: 12000000 },
//   { name: "Apple iPhone 14", category: "smartphone", price: 18000000 },
//   { name: "HP Laptop", category: "laptop", price: 10000000 },
//   { name: "Xiaomi Redmi Note 12", category: "smartphone", price: 9000000 },
//   { name: "Sony Headphones", category: "accessory", price: 1000000 },
//   { name: "Asus Zenbook", category: "laptop", price: 15000000 }
// ];

// // Faqat smartfonlarni filter qilish
// const smartphones = products.filter(product => product.category === "smartphone");

// console.log("Smartphonelar:", smartphones);

console.log(typeof "true");
