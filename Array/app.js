// const user = {
//   firstName: "gulhayo",
//   lastName: "Mirvaliyeva",
//   age: "21",
//   address: "yangiqo'rg'on",
// };
// const students = ["Amina", "Fotima", "Aisha", "Asmo"];

// for in - objectning keylari boylab yurib chiqadi

// for in - objectning keylari boylab yurib chiqadi. Arrayning indexsi boylab yurib chiqadi

// for (let key in user) {
//   console.log(`${key}: ${user[key]}`);
// }
// for (let index in students) {
//   console.log(`${index}: ${students[index]}`);
// }

// for (let key in user) {
//     let result = key == "age";
//     if (result) {
//         console.log(`${user[key]} yosh`)
//     }
// }

/// for of - arrayning elementlari boylab yurib chiqadi. obgectda xatolik beradi ishlamaydi.

// for (let value of students) {
//     console.log(value);
// }

/// array ichidan eng kattasini aniqlash///

// const numbers = [14, 21, 38, 41, 28, 14];
// let max = numbers[0];
// for (let value of numbers) {
//   if (value > max) {
//     max = value;
//   }
// }
// const numbers = [14, 21, 38, 41, 5, 28, 14, 2];
// let min = numbers[0];
// for (let value of numbers) {
//   if (value < min) {
//     min = value;
//   }
// }
// console.log(min);

///array methodlari

// const cars = ["AUDI","BMW","FERRARI"];

// push(element) - array oxiriga yangi element qoshadi va arrayning length (uzunligini) ni qaytaradi

// const result = cars.push("BUGATTI");

//const result = cars.push("");
//const result = cars.push("");
// console.log(cars);
// console.log(result);

// pop() - array oxiridan element ochiradi va ochirgan elementni qaytaradi

// const result = cars.pop()

// console.log(cars);
// console.log(result);

// shift() - array boshidagi elementni ochiradi va ochirilgan elementni qaytaradi

// const result = cars.shift()

// console.log(cars);
// console.log(result);

// unshift() - array boshiga elementni qoshadi va yangi elementni qaytaradi
// const result = cars.unshift("kia k5");

// console.log(cars);
// console.log(result);

////////////////// array method part 1

//  concat() - arraylarini birlashtirib yangi bitta array hosil qiladi.
/*
const cars = [""]; 
const car1 = ["nexia"]; 
const car2 = ["gentra"]; 
const car3 = ["Tahou"]; 
const car4 = ["BWM"]; 
const car5 = ["BYD"]; 
const car6 = ["AUDI"]; 
const garage = cars.concat(car1,car2,car3,car4,car5,car6)

console.log(garage) */

/// splice (start, length, addElement)- array ichida elementlarni qirqib oladi yoki yangi elment qoshadi va bizga array  qaytaradi. asl arrayni ozgartiradi
// const students = ["s", "a", "sh", "A"];

// const result = students.splice();  []
// const result = students.splice(1);
// const result = students.splice(2,1);

/* const result = students.splice(2,1, "odina","g")


console.log(students);
console.log(result); */

///// slice -(start,end) - stringdagi slice methodiga oxshaydi. arraydan element qirqib oladi va qirqib olgan qisimni array korinishida qaytaradi. asl arrayni ozgartirmaydi.

// const result = students.slice()
// const result = students.slice(1)
// const result = students.slice(-2)
// const result = students.slice(-3,-2)
// const result = students.slice(-3,-1)

// console.log(students)
// console.log(result)

// toString- array ichida elementlarni (,)bilan birlashtirib string hosil qiladi. parametr qabul qilmaydi. array ozgarmaydi

// const result = students.toString("-")
// const result = students.toString("")
// const result = students.toString("hdshjdscsf")
// const result = students.toString(1672943)

/*console.log(students);
console.log(result); 
console.log(typeof result); */

/* join(parametri) - array ichidagi elementlarni  birlashtirib string hosil qiladi.  array ozgarmaydi */

// const result = students.join()
// const result = students.join("")
// const result = students.join(" ")
// const result = students.join("-")
// const result = students.join("hello")
// const result = students.join(1223)

// console.log(students);
// console.log(result);

// flat () - array ichida array bolsa ana shu arrayni ichidagi elementlarni katta arrayga otkazib yuboradi. asl array ozgarmaydi yangi array qaytaradi

// const cars = ["audi",[["bwm m5","bwm y30"]],"bugatti","ferrari"]

// const result = cars.flat(2);
// console.log(cars);
// console.log(result);

// delete -array ichidan element ochiradi, va ozidan empty(bosh) joy qoldiradi va true natija qaytaradi

// const students = ["a","b","c","d"]
// const result = delete students[1];   true

// console.log(students);
// console.log(result);

// at (index) - index boyicha element qaytaradi

// const result = students.flat(2)
// console.log(students[2]);
// console.log(students);
// console.log(result);
/////////////////////////////////

// search methodlari

// const cars = ["audi", "bmw", "ferrari", "honda", "bmw"];
// indexOf(element,start) - boshidan boshlab element qidiradi topgan elementini indexsini qaytaradi topa olmasa -1, 2-parametr sifatida qayerdan boshlash kerakligini kiritadi

// const result = cars.indexOf() -1
// const result = cars.indexOf("audi")  0
// const result = cars.indexOf("AUDI") -1
// const result = cars.indexOf("bmw") 1
// const result = cars.indexOf("bmw",2) 4

// console.log(cars);
// console.log(result);

///////////////////////////////////////////////

// lastIndexOf(element,start) - oxiridan boshlab element qidiradi topgan elementini indexsini qaytaradi topa olmasa -1, 2-parametr sifatida qayerdan boshlash kerakligini kiritadi

// const result = cars.lastIndexOf() -1
// const result = cars.lastIndexOf("audi")  0
// const result = cars.lastIndexOf("AUDI") -1
// const result = cars.lastIndexOf("bmw") 4
// const result = cars.lastIndexOf("bmw",2) 1

// console.log(cars);
// console.log(result);

// includes(element start) -array ichidagi element qidiradi elementni topa olsa true chiqadi topa olmasa false chiqadi 2-parametr sifatida qaydan boshlash kerakligini kiritadi va ong tomonga qarab yuradi ;

// const result= cars.includes() false
// const result= cars.includes("audi") true
// const result= cars.includes("AUDI") false
// const result= cars.includes("ferrari") true
// const result= cars.includes("ferrari",3) false
// const result= cars.includes("ferrari",) true

// console.log(cars);
// console.log(result);

// ////////////find(callback); -lement qaytaradi

// const result = cars.find((car) => {
//   return car == "ferrari";
// });

// console.log(cars);
// console.log(result);

// const students = [
//   { ism: "suhrobbek", yosh: 16, telefon: 6565 },
//   { ism: "azamat", yosh: 14, telefon: 1424 },
//   { ism: "shomurod", yosh: 16, telefon: 4308 },
//   { ism: "odina", yosh: 20, telefon: 8038 },
//   { ism: "gulhayo", yosh: 21, telefon: 4150 },
//   { ism: "azimjon", yosh: 25, telefon: 1424 },
// ];

// const data = students.find((student) => {
//   return student.ism == "suhrobbek";
// });

// console.log(data);

// const user = students.find((student) =>{
//     return student.telefon == 4308;
// });
// console.log(user);

//////////////// findIndex(callback);- index qaytaradi

// const result = cars.findIndex((car) => {
//   return car == "ferrari";
// });

// console.log(cars);
// console.log(result);

// const dataIndex = students.findIndex((student) => {
//   return student.ism == "suhrobbek";
// });
// console.log(dataIndex);

//////////////// findLast(callback);- element qaytaradi

// const result = cars.findLast((car) => {
//   return car == "bmw";
// });

// console.log(result);

// const data = students.findLast((student) => {
//   return student.telefon == 1424
// });
// console.log(data);

//////////////// findLastIndex(callback);- index qaytaradi

/*const result = cars.findLast((car) => {
  return car == "bmw";
});

console.log(result);

const data = students.findLastIndex((student) => {
  return student.telefon == 1424
});
console.log(dataIndex);*/

////////////////////////////////

//sort methods - alfavid boyicha yoki raqamlarni tartiblaydi arrayni ozgartiradi

// const cars = ["tesla", "audi", "bmw", "ferrari", "honda", "bmw"];
// const result = cars.sort()

// console.log(cars);
// console.log(result);

//////////////////////////////

// const numbers = [18, 7, 24, 19, 5, -58, -6, 65];

//numbers.sort((a,b) => a-b)

// numbers.sort((a,b) => b-a)

// console.log(numbers);

///////////////////////////////////
// const students = [
//   { ism: "suhrobbek", yosh: 16, telefon: 6565, coin: 90 },
//   { ism: "azamat", yosh: 14, telefon: 1424, coin: 50 },
//   { ism: "shomurod", yosh: 16, telefon: 4308, coin: 75 },
//   { ism: "odina", yosh: 20, telefon: 8038, coin: 98 },
//   { ism: "gulhayo", yosh: 21, telefon: 4150, coin: 140 },
//   { ism: "azimjon", yosh: 25, telefon: 1424, coin: 1999 },
// ];

// students.sort((a,b) => a.ism.localeCompare(b.ism))
// students.sort((a,b) => a.yosh-b.yosh)

// console.log(students);

///////////////////////////

// reverse () - arrayni teskari tartibda ozgartiradi. arrayni ozgartiradi.

// cars.reverse()
// numbers.reverse()
// students.reverse()

// console.log(cars);
// console.log(numbers);
// console.log(students);

//////////////////////////

// toSorted() - sort bn bir xil ishlaydi.farqi array ozgartimaydi. bizga yangi array qaytaradi.

/*const newCars = cars.toSorted();
const newNumbers = numbers.toSorted((a, b) => a - b);
const studentByName = students.toSorted((a, b) => a.ism.localeCompare(b.ism));
const studentByAge = students.toSorted((a, b) => a.yosh - b.yosh);

console.log(cars);
console.log(newCars);
console.log(numbers);
console.log(newNumbers);
console.log(students);
console.log(studentByName);
console.log(studentByAge);*/

//////////////////////////////

// toReversed() reverese bn bir xil ishlaydi.farqi arrayni ozgartiradi,bizga yangi array qaytaradi

/*const newCars = cars.toReversed()
const newNumbers = numbers.toReversed()
const newStudents = students.toReversed()
console.log(cars);
console.log(newCars);
console.log(numbers);
console.log(newNumbers);
console.log(students);
console.log(newStudents);*/

////////////////////////////////

//Math.min.appLy() -console.log dan elementni eng kachigini topish uchun ishlatiladi

/*const min = Math.min.apply(null, numbers)

console.log(numbers);
console.log("min:", min);

//Math.max.appLy() - console.log dan elementni eng kattasini topish uchun ishlatiladi

const max = Math.max.apply(null, numbers)

console.log(numbers);
console.log("max:", max);*/

///////////////////////////////////////////////////////////////////

////Iteration Methods
//  const ismlar = ["abror","ahror","azim","nodir"]


//forEach(callback)- arrayni xar bitta elementiga callback funksiyani ishlatib beradi funfsiya parametrga 1- element keladi,2-element index si keladi 3- element arrayni ozi keladi

// ismlar.forEach((ism, index, arr) => {
//   console.log(index,ism);
//   // console.log(arr);

// })

// ismlar.forEach((ism, index,) => {
//   console.log(`${index +1}- ${ism} bek`);
//   // console.log(arr);
// });

// students.forEach((student, index) => {
//   console.log(`${index + 1} ${student.ism} ning telefoni${student.telefon}`);
// });

/////////////////////////////////////////

// map(call back);  - for ech bn bir xil ishlaydi. farqi map- yangi array qaytaradi, forEach esa array qaytarmaydi

// const newIsmlar = ismlar.map((ism) => {
//   const newIsm = ism + "bek";
//   console.log(newIsm);
//   return newIsm;
// });
// console.log(newIsmlar);
////////////////////////////

// console.log(newIsimlar) --

// const numbers = [1,2,3,4,5,6,7,8,9,10]

// const newNumbers = numbers.map((number)=> number *5)
// const newNumbers = numbers.map((number,index)=> number *5)
// console.log(newNumbers);

///////////////faqat isimlar

// const newStudents = students.map((student) => {
//   return student.ism
// })
// console.log(newStudents);

////////// ismlar va telefon
// const newStudents = students.map((student) => {
//   return {
//     ism: student.ism,
//     telefon: student.telefon,
//   };
// });
// console.log(students);

//////////////flatMap()- map bn bir xil ishlaydi faqat array ichida array kelsa arraylarni ochib tashlaydi.
// const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// const newNumbers = numbers.flatMap((number) => number * 5);
// const newNumbers = numbers.flatMap((number, index) => [number, number * 5]);
// console.log(newNumbers);

///////////////filter(callback) -malumotlarni filtir qilish uchun ishlatiladi
// const numbers = [18, 7, 24, 19, 5, -58, -6, 65];
/*const newNumbers = numbers.filter((number) => {
  // return number % 3 == 0;
  return number >= 20;
});
console.log(newNumbers);

const newStudents = students.filter((student) => {
  return student.coin >= 90;
});
console.log(newStudents); */

///////////////////reduce(callback, initaLValue)-arrayning har bitta elementlariga callback funksiyani ishlatib beradi.

// const result = numbers.reduce((total,number)=> (total+=number),100)
// const result = numbers.reduce((total,number)=> (total+=number),null)

// console.log(result);

/////////////////every(callback)

// const result = student.every((student) => {
//   return student.yosh > 10
// })
// console.log(result);

//some(callback);

// const result = some.every((student) => {
//   return student.yosh > 16;
// });

// ///////////////from()-- stringlarni arrayga ogirib beradi stringning split methodi kabi
// let text = "Uzbejistan";
// const result = Array.from(text);
// console.log(result);

// 34. Keys(callback)- objectdagi keyslarni bitta arrayga joylashtirib beradi.
// 35. values(callback)- objectdagi valuelarni bitta arrayga joylashtirib beradi.
// 36. entries(callback)- objectdagi key va valuelarni bitta arrayga joylashtirib beradi.va hosil bo'lgan arraylarni umumiy bitta katta arrayga joylshtirib beradi.

/*const user = {
    firstName: "Azimjon",
    lastName: "Jalilov",
    Age: 25,
    country: "Uzbekistan",
    color: undefined,
    car: null,
    isGraduated: true
};

const keys = Object.keys(user)
const values = Object.values(user)
const entries = Object.entries(user)

console.log(keys);
console.log(values);
console.log(entries);*/

/////////////////////with(index, newelement) - asl arrayni ozgartirmasdan array ichidagi elementlarni ozgartirib yangi array qaytaradi

/*const users = ["anvar","sarvar","komil"]
const newUsers = users.with(1, "sardor")

console.log(users);
console.log(newUsers);*/

///////////////////////spread operatori(...)

// const car1 = ["bmw","audi"]
// const car2 = ["nexia","ferrari"]
// const car3 = ["bugatti","kia","honda"]

// const garage = [...car1,...car2,...car3]
// console.log(garage);

//////////////////////////TAKRORLASH////////////////////////

// for
// const ismlar =["anvar", "olim","ikrom"]
// for (let i = 0; i < ismlar.length; i ++) {
//   ismlar[i] += "bek"
// }

// console.log(ismlar);

// console.log("for");
// for (let i = 0; i < 7; i++) {
//   console.log(i);
// }

// console.log("while");
// let j = 0;
// while (j < 7) {
//   console.log(j);
//   j++;
// }

// console.log("do while");

// let k = 0;
// do {
//   console.log(k);
//   k++;
// } while (k < 7);

//////////misol////////////
// const numbers = [ 10,12,7,5,28,-10,-5]
// let max = numbers[0]

// for(let i= 1; i< numbers.length; i++) {
//   if(max <numbers[i]){
//     max = numbers[i]
//   }
// }
// console.log(max);

// const numbers = [ 10,12,7,5,28,-10,-5]
// let min = numbers[0]

// for(let i= 1; i< numbers.length; i++) {
//   if(min > numbers[i]){
//     min = numbers[i]
//   }
// }
// console.log(min);

///////for in////// for of/////

// const user = {
//   fistName: "Azimjon",
//   lastName:"Jalilov",
//   age: 25,
//   adress: "Nmangan",
// }
// const students = ["anvar","komil","sarvar"]

// for (let key in user){
//   console.log(user[key]);
// }
// for (let index in students) {
//   console.log(students[index]);
// }
// for (let index in students) {
//   console.log(students[index])
// }

// for (let student of students) {
//   console.log(student);
// }
// Amaliyot uchun //
const students = [
  { name: "Sardor", level: "HTML", coin: 450 },
  { name: "Anvar", level: "Javascript", coin: 150 },
  { name: "Bexruz", level: "CSS", coin: 250 },
  { name: "Bobur", level: "Javascript", coin: 350 },
  { name: "Kamoliddin", level: "HTML", coin: 50 },
  { name: "Afzalbek", level: "React", coin: 750 },
];
// 1. alfabit boyicha tartiblash
const SortedStudents = students
  .slice()
  .sort((a, b) => a.name.localeCompare(b.name));
console.log("alfabit boyicha tarttiblangan", SortedStudents);

// 2. faqat javascriptda o’qiydigan o’quvchilarni alohida arrayga chiqarib bering.
const jsStudents = students.filter((student) => student.level === "Javascript");
console.log("2. Javascriptda o'qiydiganlar:", jsStudents);

// 3. 300 coindan ko’p yig’gan o’quvchilarni ajratib bering

const richStudents = students.filter((student) => student.coin > 300);
console.log("3. 300 coindan ko'p yig'ganlar:", richStudents);

// 4. shu gruhda o’quvchilarning umumiy yig’gan coinini topib bering.
const totalCoins = students.reduce((sum, student) => sum + student.coin, 0);
console.log("4. Umumiy coin yig'imi:", totalCoins);
