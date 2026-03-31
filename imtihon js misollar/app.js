//  Ikkita sondan kattasini chiqarib beradigan funksiya yozing.

// function kattasiniTop(a,b) {
//     if (a > b) {
//         return a;
//     }
//     else {
//         return b;
//     }
// }
// console.log(kattasiniTop(28, 90));
// console.log(kattasiniTop(88, 20));
// console.log(kattasiniTop(82, 70));

// 1 sonni musbat yoki manfiligini aniqlash

// function musbatManfiyaniqlash(a) {
//   if (a >= 0) {
//     return "musbat";
//   } else if (a < 0) {
//     return "manfiy";
//   } else {
//     return "nol";
//   }
// }

// Funksiyani chaqirish va natijani ekranga chiqarish
// console.log(musbatManfiyaniqlash(4));  // musbat
// console.log(musbatManfiyaniqlash(-3)); // manfiy
// console.log(musbatManfiyaniqlash(0));  // nol

// 2 juft yoki toqligini aniqlash

// function jufttoqliginianiqlash(a) {
//   if (a % 2 == 0) {
//     return "juft";
//   } else  {
//     return "toq";
//   }
// }
// console.log(jufttoqliginianiqlash(7));
// console.log(jufttoqliginianiqlash(8));

// 3 uchta sondan kattasini topish

// function kattasiniTopish(a, b, c) {
//     if (a >= b && a >= c) {
//         return a;
//     } else if (b >= a && b >= c) {
//         return b;
//     } else {
//         return c;
//     }
// }

// console.log(kattasiniTopish(13, 15, 29)); // 29
// console.log(kattasiniTopish(45, 12, 20)); // 45
// console.log(kattasiniTopish(7, 7, 3));    // 7
// console.log(kattasiniTopish(5, 5, 5));    // 5

// 4. -- baholash tizimi foydalanuvchi kiritgan balga qarab baho chiqaring.
// 90 va undan yuqori bolsa "Alo"
// 80-89 bolsa "yaxshi"
// 70-79 bolsa "qoniqarli"
// 0-69 bolsa "qoniqarsiz"

// function baholash(oquvchi) {
//   if (oquvchi >= 90) {
//     return "A'lo";
//   } else if (oquvchi >= 80 && oquvchi < 90) {
//     return "Yaxshi";
//   } else if (oquvchi >= 70 && oquvchi < 80) {
//     return "Qoniqarli";
//   } else {
//     return "Qoniqarsiz";
//   }
// }

// let oquvchiBaho = parseInt(prompt("Baxoni kiriting: "));  // parseInt stringni songa ogirib beradi chunchi prompt dan string keladi bu sonlarda muommo bolishi mummkin
// console.log(baholash(oquvchiBaho));

// 5 --chegirma hisoblash dokondagi haridor sotib olgan summasiga qarab chegirma hisoblash
// 100 mingdan ortiq bolsa 10% chegirma
// 50 ming 100minggacha bolsa 5% chegirma
// 50 mingdan kam bolsa chegirma yoq

// function chegirma(summa) {
//   if (summa >= 100) {
//     return "10% chegirma";
//   } else if (summa >= 50 && summa < 100) {
//     return "5% chegirma";
//   } else {
//     return "Chegirma yo‘q";
//   }
// }

// let xaridor = parseInt(prompt("Xarid summasini kiriting:"));
// console.log(chegirma(xaridor));

// 6.----- Tug'ilgan yilingizdan yoshni aniqlash:
//  Foydalanuvchi tug'ilgan yilini kiritadi. Hozirgi yilga  qarab,   uning yoshini aniqlang.
//  Agar foydalanuvchi 18 yoshdan kichik bo'lsa, "Voyaga yetmagan" deb chiqaring.

// function yoshAniqlash(tugilganYil) {
//   let hozirgiYil = new Date().getFullYear(); // Hozirgi yilni olish
//   let yosh = hozirgiYil - tugilganYil; // Yoshni hisoblash

//   if (yosh < 18) {
//     console.log("Voyaga yetmagan");
//   } else {
//     console.log("Sizning yoshingiz: " + yosh);
//   }
// }

// Foydalanuvchidan tug‘ilgan yilni olish
// let tugilganYil = parseInt(prompt("Tug‘ilgan yilingizni kiriting:"));

// Funksiyani chaqirish
// yoshAniqlash(tugilganYil);


// 7.----- Foydalanuvchini kirish qilish: Foydalanuvchi login va parol kiritadi:
// Agar login "admin" va parol "1234" bo'lsa, "Hush kelibsiz!" deb chiqaring.
// Aks holda, "Login yoki parol noto' g'ri" deb chiqaring.

// 8. Tepalik yoki pastlikni aniqlash: Foydalanuvchi haroratni kiritadi:
// Agar harorat 0 dan past bo'lsa, "Muzlik" deb chiqaring.
// 0 dan yuqori va 30 dan past bo'lsa, "Yoqimli harorat"
// 30 dan yuqori bo "lsa, "Tuda issiq" deb chiqaring.

// 9. Havola qabul qilish: Foydalanuvchi soatni kiritadi:
// Agar soat 6 dan 12 gacha bo'lsa, "Ertalab" deb chiqaring,
// Agar soat 12 dan 18 gacha bo'lsa, "Kunduzi" deb chigaring
// Agar soat 18 dan 24 yoki 0 dan 6 gacha bo`lsa, "Kechasi" deb chiqaring.

// 10. Oy mavsumi aniqlash: Foydalanuvchi yilning oy raqamini kiritadi (1-12):
// 12, 1, 2 - "Qish"
// 3,4,S一"Bahor"
// 6, 7,8-"Yoz"
// 9, 10, 11 -"Kuz"

// 11. Hafta kuni aniqlash: Foydalanuvchi haftaning kun raqamini kiritadi (1-7):
// 1: "Dushanba"
// 2: "Seshanba"
// 3: "Chorshanba"
// 4: "Payshanba"
// 5: "Juma"
// 6: "Shanba"
// 7: "Yakshanba"
// function haftaKuni(raqam) {
//   switch (raqam) {
//     case 1:
//       console.log("Dushanba");
//       break;
//     case 2:
//       console.log("Seshanba");
//       break;
//     case 3:
//       console.log("Chorshanba");
//       break;
//     case 4:
//       console.log("Payshanba");
//       break;
//     case 5:
//       console.log("Juma");
//       break;
//     case 6:
//       console.log("Shanba");
//       break;
//     case 7:
//       console.log("Yakshanba");
//       break;
//     default:
//       console.log("Noto‘g‘ri raqam! 1 dan 7 gacha kiriting.");
//   }
// }

// Foydalanuvchidan hafta kun raqamini olish
// let kunRaqami = parseInt(prompt("Hafta kunining raqamini kiriting (1-7):"));

// Funksiyani chaqirish
// haftaKuni(kunRaqami);


// 12. Mahsulot narxini aniqlash: Foydalanuvchi mahsulotning sonini kiritadi:
// Agar mahsulot 10 tadan kam bo*lsa, narx 500 so'm
// 10 yoki undan ortiq bo lsa, narx 450 sofm.

// 13. Yil fasli bo'yicha harorat tavsiyasi: Foydalanuvchi faslni kiritadi ("qish", "bahor",
// "kuz"). Har bir faslga mos ]arorat va tavsiyani chiqaring:
// Qish: "Sovuq, issiq kiyining.'
// Bahor: "Ob-havo o* zgaruvchan, ehtiyot bo`ling."
// Yoz: "Issiq, suyuqlik kof M proq iching.
// Kuz: "Sovuq kunlarga tayyor turing.

// 14. 0%yin ballariga qarab bonus hisoblash: Foydalanuvchi o yin ballarini kiritadi:
// Agar ball 50 dan kam bo'lsa, hech qanday bonus yo'q.
// 50 dan 100 gacha bo'1sa, 10 bonus ball qo'shilsin.
// 100 dan yuqori bo'lsa, 20 bonus ball qo'shilsin.

// 15. Son 5 ga va 3 ga bo linishini tekshirish: Foydalanuvchi son kiritadi. Agar son bir vaqtning o'zida 5 ga
// ham, 3 ga ham bo'linadigan bo'lsa, "5 va 3 ga bo'linadi" deb chiqaring. Aks holda, "Bo'linmaydi" deb
// chiqaring

// 16. Avtomobil jarimasi: Foydalanuvchi avtomobil tezligini kiritadi:
// Agar tezlik 60 km/soatdan past bo'lsa, "Tezlik me' yorida".
// 60 dan 80 gacha bo'Isa, "Ogohlantirish"
// 80 dan yuqori bo lsa, "Jarima" deb chiqaring

// 17. Chiqimlarni hisoblash: Foydalanuvchi oylik daromadini va xarajatlarini kiritadi:
// Agar xarajat daromaddan kam bor lsa, "Tejamkorlik"
// Agar xarajat daromadga teng bo`lsa, "Barqaror"
// Agar xarajat daromaddan ortiq bo" lsa, "Ortiqcha sarf-xarajat" deb chiqaring

// 18. Narx cheklovi: Mahsulot narxi kiritiladi:
// eJal
// cmqarmng:
// Agar narx 100 mingdan oshsa, "Qimmat"
// 50 mingdan 100 minggacha bo lsa, "O*rtacha":
// 50 mingdan kam bo lsa, "Arzon" deb chiqaring.

// 19. Butun son berilgan. Agar, berilgan son musbat bo'lsa, 1 ga oshirilsin, aks holda o'zgartirilmasin. Hosil
// bo'lgan sonni ekranga chiqaruvchi programma tuzilsin.

// 20. Butun son berilgan. Agar, berilgan son musbat bo'lsa, 1 ga oshiring, aks holda 2 ga kamaytiring.
// Hosil bo'lgan sonni ekranga chiqaruvchi programma tuzilsin..

// 21. Butun son berilgan, Agar, berilgan son musbat bo'lsa, 1 ga oshiring, agar manfiy bo'lsa 2 ga
// kamaytiring. Agar 0 ga teng bo'lsa, 10 ni o zlashtirsin. Hosil bo'lgan sonni ekranga chiqaruvchi
// programma tuzilsin.

// 21. Butun son berilgan. Agar, berilgan son musbat bo'lsa, 1 ga oshiring, agar manfiy bo'lsa 2 ga
// kamaytiring. Agar 0 ga teng bo'lsa, 10 ni o'zlashtirsin. Hosil bo'lgan sonni ekranga chiqaruvchi
// programma tuzilsin

// 22. Uchta butun son berilgan. Shu sonlar orasidan nechta musbat son borligini aniqlovchi programma
// tuzilsin.

// 23. Uchta butun son berilgan. Shu sonlar orasidan nechta musbat va manfiy son borligini aniqlovchi
// programma tuzilsin.

// 24. ikkita butun son berilgan. Shu sonlarning kattasini aniqlovchi programma tuzilsin

// 25. Ikkita butun son berilgan. Shu sonlarning kichigini tartib raqamini aniqlovchi programma tuzilsin

// 26. Ikkita butun son berilgan. Shu sonlarning avval kattasini keyin kichigini ekranga chiqaruvchi
// programma tuzilsin.

// 27. A va B haqiqiy sonlari berilgan. Shu sonlarni shunday o'zgartirish kerakki, A son kichik, B son katta
// bo'lsin. A va B ning qiymati ekranga chiqarilsin

// 28. A va B butun sonlari berilgan. berilgan. Agar o'zgaruvchilar ofzaro teng bo'lmasa, A va B o'zgaruvchilari
// ularning yig'indisini o 'zlashtirsin. Agar teng bo'lsa, 0 ni o'zlashtirsin. A va B B ning qiymati ekranga
// chiqarilsin.

// 29. A va B butun sonlari berilgan. Agar o'zgaruvchilar o'zaro teng bo'lmasa, A va B bu sonlarning
// kattasini o'zlashtirsin. Agar teng bo'lsa, 0 ni o'zlashtirsin. A va B ning qiymati ekranga chiqarilsin.

// 30. Uchta son berilgan. Shu sonlarning kichigini aniqlovchi programma tuzilsin.

// 31. Uchta son berilgan. Shu sonlarni o'rtachasi (ya'ni katta va kichik sonlar orasidagi son) ni aniqlovchi

//  Mavzu: For,while, do while

// 32. Toq sonlar yig indisi: for tsiklidan foydalanib, 1 dan 100 gacha bolgan toq sonlarning  yig'indisini
// hisoblang

// 33. Teskari so'zni chiqarish: Foydalanuvchi bir so'z kiritadi. for tsiklidan foydalanib, ushbu so'zni
// teskari qilib chiqaring

// 34. Sonlar orasidan maxsus sonlarni topish: for tsiklidan foydalanib, 1 dan 50 gacha bo'lgan barcha
// sonlarni tekshiring. Agar son 5 ga bo'linadigan bo'lsa, uni konsolga chiqaring

// 35. 10 marta "Salom, dunyo!" yozuvi: for tsiklidan foydalanib, 10 marta konsolga "Salom, dunyo" deb
// yozing

// 36. 1 dan 10 gacha bo lgan sonlarning yig'indisi: for tsiklidan foydalanib, 1 dan 10 gacha bo'lgan
// sonlarning yig'indisini hisoblang va natijani konsolga chiqaring

// 37. palindromni tekshirish:Foydalanuvchi bir matn yoki son kiritadi. for tsiklidan foydalanib, ushbu
// qiymatning palindrom (teskari o'qilganda bir xil) ekanligini tekshiring. Masalan: "abba -- palindrom,
// "hello" - palindrom emas.

// 38. Berilgan oraliqdagi tub sonlarni hisoblash: Foydalanuvchi ikkita son (A va B) kiritadi Shu oralladagi
// barcha tub sonlarni topib, ularning umumiy sonini va yig'indisini chiqaring

// 39. 1 dan 10 gacha bo'lgan sonlar orasidan faqat 5 ga bo'linadigan sonlarni toping

// 40. 1dan 5gacha sonning kvadratlarini chiqarib bering

//                                  Mavzu: Math medotlari

// 41. Tasodifiy son olish (Math.random()
// Berilgan 0 dan 50 gacha bo lgan tasodifiy sonni chiqarib bering.

// 42. Eng katta sonni topish (Math.max())
// Berilgan 3 ta son orasidan eng katta sonni toping.

// 43. Eng kichik sonni topish (Math.min())
// Berilgan 5 ta son orasidan_eng kichik sonni toping

// 44. Kvadrat ildizni hisoblash (Math.sqrt())
// Berilgan sonning kvadrat ildizini hisoblang

// 45. Sonni pastga yaxlitlash (Math.floor())
// Berilgan 7.8 sonini pastga yaxlitlang

// 46. Yaxlitlash (Math.round())
// Berilgan 9.4 sonini yaxlitlab chiqarib bering.

// 45. Sonni pastga yaxlitlash (Math.floor())
// Berilgan 7.8 sonini pastga yaxlitlang

// 46. Yaxlitlash (Math.round())
// Berilgan 9.4 sonini yaxlitlab chiqarib bering

// 47. Manfiy sonni musbatga aylantirish (ath.abs())
// Berilgan manfiy -10 sonini musbat qilib chiqarib bering

//                  Mavzu: Function (Decloration,expression,arrow, ....)

// 48. Oddiy qo'shish funksiyasi
// Berilgan ikki sonni qo'shib natijani qaytaradigan funksiya yozing

// 49. Sonni kvadratga ko'tarish funksiyasi
// Berilgan sonni kvadratga ko'taradigan funksiya yozing

// 50. Salomlashish funksiyasi
// Foydalanuvchi ismini qabul qilib, unga salom beradigan funksiya yozing

// 51. Berilgan sonning kvadrat ildizini hisoblash funksiyasi
// Berilgan sonning kvadrat ildizini hisoblaydigan funksiya yozing

// 52. Maxsus xabar chiqarish funksiyasi
// Agar foydalanuvchi yoshini kiritgan bo'lsa, unga xabarni chiqaradigan funksiya yozing.
// Masalan, agar yosh 18 va undan katta bo lsa, "Kirish mumkin", aks holda "Kirish mumkin emas"
// xabarini chiqaring

// 52. Maxsus xabar chiqarish funksiyasi
// Agar foydalanuvchi yoshini kiritgan bo'lsa, unga xabarni chiqaradigan funksiya yozing
// Masalan, agar yosh 18 va undan katta bo lsa, "Kirish mumkin", aks holda "Kirish mumkin emas"
// xabarini chiqaring

// 53. Yigindi hisoblash funksiyasi
// Berilgan n sonigacha bo'lgan barcha sonlarning yig'indisini hisoblaydigan funksiya yozing.

// 54. Birinchi va ikkinchi katta sonni topish
// Berilgan 3 ta son orasidan birinchi va ikkinchi eng katta sonni qaytaradigan funksiya yozing

// 55. Faktorialni hisoblash
// Berilgan sonning faktorialini hisoblaydigan funksiya yozing (n!=n* (n-1) * ... * 1).

// 56. Toq yoki juft sonni aniqlash
// Berilgan sonning toq yoki juft ckanligini aniqlaydigan funksiya yozing

// 57. Revers (orqaga aylantirish)
// Berilgan so'zni orqaga aylantiradigan funksiya yozing.

// 58. Fibonacci ketma-ketligini hisoblash
// Berilgan n soniga qarab, Fibonacci ketma-ketligini chiqaradigan funksiya yozing. Fibonacci
// ketma-ketligi quyidagicha bo'ladi:
// 0, 1, 1, 2, 3, 5, 8, 13, 21, ...

// 59. Anagrammiya tekshirish
// Ikki so' zni berilgan bo'lib, ularning anagramma ekanligini tekshiradigan funksiya yozing. Ikki
// so'z anagramma bo'ladi, agar ularning harflari bir xil bo'lsa (bir xil soni va tartibda).

// 60. Palindromni tekshirish
// Berilgan so zning palindrom ekanligini tekshiradigan funksiya yozing. Palindrom - orqaga
// o' qilganda ham xuddi shunday bo'lgan so*z (masalan, "madam")

// 61. Xarakter sonini hisoblash
// Berilgan so zdagi harflar va raqamlar sonini hisoblaydigan funksiya yozing

// 62. Yoshni tekshirish va guruhga ajratish
// Berilgan yoshni tekshirib, quyidagi guruhlarga ajratadigan funksiya yozing:
// 0-12: "Bola"
// 13-19: "O'smir"
// 20-64: "Katta"
// 65 va undan katta: "Keksalar"

// 63. Maxsus xabar (valyuta konversiyasi)
// Berilgan miqdorni turli valyutalarga aylantiradigan funksiya yozing. (Masalan, 1 USD =10500
// UZS)

// 64. Sonlar orasidagi eng katta farq
// Berilgan ikki son orasidagi eng katta farqni hisoblaydigan fuksiya yozing. Agar sonlar bir xil
// bo'lsa, "Farq yo'q" deb chiqaring.

// 65.Birinchi raqamni aniqlash
// Berilgan raqamlar ketma-ketligida birinchi juft raqamni topib, uni qaytaradigan funksiya
// yozing.

//              Mavzu : String metodlari

// 65. Matnni faqat katta harflarni ajratib olish
// Masala: "JavaScript String Metodlari" matnidan faqat katta harflarni for loop yordamida
// ajratib oling.
// Input: "JavaScript String Metodlari"
// Output: "JSSM"

// 66. Ma'lum belgi indeksini toping
// Masala: Berilgan matnda "s" belgisi birinchi bo'lib qayerda uchrashini aniqlang.,
// Input: "javascript string metodlari"
// Output: 4

// 67. Qidiruv amalga oshirish
// Masala: Berilgan matnda "string" so'zi bor-yo'qligini tekshiring.
// Input: "javascript string metodlari"
// Output: true

// 68. Matndan substring kesib olish
// Masala: "metodlari" so'zini matndan ajratib oling.
// Input: "javascript string metodlari"
// Output: "metodlari"

// 69, Matnni har bir belgisini ikki marta takrorlash
// Masala: "JavaScript" matnidagi har bir belgi ikki marta yozib qaytarilsin.
// Input: "Javascript"
// Output: "JJaavvaaSSccrriipptt"

// 70. Ma'lum belgini almashtirish
// Masala: "javascript string metodlari" matnidagi barcha "i" harflarini "1" bilan
// almashtiring.
// Input: "javascript string metodlari"
// Output: "javascr1pt string metodlarl"

// 71. Matndagi har bir belgi uchun indeksni chiqarish
// Masala: "JavaScript" matnidagi har bir belgini va uning indeksini for loop yordamida chiqarib bering
// Input: "JavaScript"
// Output:

// 72. Matnni ma'lum belgidan keyin ajratib oling
// Masala: "javascript string metodlari" matnidagi "string" so zidan keyin keladigan qismni qaytaring
// Input: "javascript string metodlari"
// Output: metodlari"

// 73. Matnni ma'lum uzunlikka qisqartirish
// Masala: Matn uzunligini 15 belgidan oshmasligi uchun uni qisqartiring va oxiriga
// Input: "javascript string metodlari"
// Output: "javascript str.

// 74. String ichida stringni qidirish
// Masala: "javascript string metodlari" matnida "java" bo'lagi qayerdan boshlanishini aniqlang.
// Input: "javascript string metodlari"
// Output: 0

// 75. String boshidan yoki oxiridan bo'sh joylarni olib tashlash
// Masala: " javascript string metodlari " matnidagi boshida va oxiridagi bo'sh joylarni o'chiring
// Input: " javascript string metodlari"
// Output: "javascript string metodlari"

// 77. Belgilarning ASCII kodini olish
// Masala: "JavaScript" matnidagi "s" harfining ASCII kodini qaytaring
// Input: "JavaScript"
// Output: 83

// 78. Belgi o'rnini ozgartirish
// Masala: "hello world" matnida 6-joydagi probelni "_" bilan almashtiring
// Input: "hello world"
// Output: "hello_world"

// 79. Matnni teskari chiqarish
// Masala: "Javascript" stringini for loop yordamida teskari o`zgartirib qaytaring
// Input: "Javascript"
// Output: "tpircSavaJ"

// 80. Ma'lum harflarni sanash
// Masala: Matnda "a" harfi necha marta ishlatilganligini hisoblang.
// Input: "javascript string metodlari"
// Output: 3

// 81. Ikki matnni birlashtirish
// Masala: Ikkita matnni birlashtirib yangi matn yarating
// Input: ("Javascript", "Metodlari")
// Output: "JavaScriptMetodlari"

// 82. Matndagi birinchi va oxirgi belgini olib tashlash
// Masala: Berilgan matnning faqat birinchi va oxirgi belgisini olib tashlang.
// Input: "Javascript"
// Output: "avaScrip"

// 83. Matndagi birinchi uchta belgini qaytarish
// Masala: Matndan faqat birinchi uchta belgini ajratib qaytaring.
// Input: "Metodlari"
// Output: "Met"

// 84. Matndagi ma'lum belgilarni olib tashlash
// Masala: Matndan barcha "e" harflarini olib tashlang
// Input: "JavaScript Metodlari"
// Output: "JavaScript Mtodlari"

// 85. Katta va kichik harflarni almashtirish
// Masala: Matndagi barcha katta harflarni kichikka va kichik harflarni kattaga almashtiring.
// Input: "JavaScript"
// Output: "jAVASCRIPT"

// 86. Stringni aniqlangan uzunlikka yetkazish
// Masala: Matnning uzunligini 20 ga teng qilib, qolgan qismini "*" bilan to ldiring
// Input: "JavaScript"
// Output: "JavaScript**********"

// 87. String oxirini o zgartirish
// Masala: "Javascript " so zining oxirgi uchta harfini "***" bilan almashtiring
// Input: "JavaScript"
// Output: "Javascr***"

// 88. Matnni katta yoki kichik harflar aralashmasiga o'tkazish
// Masala: Matnni katta va kichik harflar aralashmasiga o`zgartiring (har bir belgining o'rni
// bo'yicha almashtiring)
// Input: "JavaScript"
// Output: "JaVaScRiPt"
// irish

// 89. Matndagi belgilarni ma'lum bir belgi bilan almashtirish
// Masala: "JavaScript String Metodlari" matndagi barcha "a" harflarini "@" bilan
// almashtiring.
// Input: "JavaScript String Metodlari"
// Output: "J@v@script String Metodleri"

// 90. Matndan faqat unli harflarni ajratib olish
// Masala: "JavaScript" matnidagi barcha unli harflarni ajratib oling.
// Input: "JavaScript"
// Output: "aai"

// 91. Stringdagi har bir belgi necha marta uchrashganini aniqlash
// Masala: "Javascript" stringidagi har bir belgining uchrash sonini for loop yordamida aniqlang.
// Input: "JavaScript"
// Output:

// 91. Stringdagi har bir belgi necha marta uchrashganini aniqlash
// Masala: "JavaScript" stringidagi har bir belgining uchrash sonini for loop yordamida aniqlang.
// Input: "JavaScript"
// Output:

//                      Mavzu :Array metodlari

// 92. Elementlarni juftlashtirish
// Masala: Berilgan massivdan faqat juft sonlarni ajratib oling
// Input: [1, 2, 3, 4, 5, 6]
// Output: [2, 4, 6]

// 93, elementlarni ikki barobarga oshirish
// Masala: Berilgan massivdagi har bir elementni 2 barobarga oshiring,
// Input: [1, 2, 3, 4]
// Output: [2, 4, 6, 8]

// 94. Elementlar yig indisi
// Masala: Berilgan massivdagi barcha sonlarning yig'indisini hisoblang
// Input: [5, 10, 15]
// Output: 30

// 95. Takrorlangan elementlarni olib tashlash
// Masala: Berilgan massivdagi takrorlangan elementlarni olib tashlab, unikal massiv hosil
// qiling.
// Input: [1, 2, 2, 3, 4, 4,5]
// Output: [1, 2, 3, 4,5]


// 96. Eng katta qiymatni topish
// Masala: Berilgan massivdan eng katta qiymatni aniqlang
// Input: [10, 20, 5, 40, 15]
// Output: 40


// 97. Massivni tartibga solish
// Masala: Berilgan massivni o'sis h tartibida saralang
// Input: [5,2, 8, 1, 4]
// Output: [1, 2, 4,5,8]


// 98. Massivni stringga aylantirish
// Masala: Berilgan massiv elementlarini vergul bilan ajratib, bitta stringga aylantiring
// Input: [1, 2, 3, 4]
// Output: "1,2,3,4'


// 99. Matnlardan uzunroq sozlarni topish
// Masala: Berilgan massivdagi uzunligi 4 ta belgidan katta bo'lgan sozlarni ajratib oling.
// Input: ["apple", "kiwi", "banana", "pear"]
// Output: ["apple", "banana"]


// 100. Massivlarni birlashtirish
// Masala: Berilgan ikki massivni birlashtirib yangi massiv hosil qiling
// Input: [1, 2, 3] va [4, 5,6]
// Output: [1, 2, 3, 4,5, 6]


// 101. Foydalanuvchi yoshlarini ortacha hisoblash
// Masala: Massivdagi sonlarning o'rtacha qiymatini hisoblang
// Input: [18, 22, 30, 25, 28]
// Output: 24.6


// 102. Negativ sonlarni ajratib olish
// Masala: Berilgan massivdagi faqat manfiy sonlarni ajratib oling,
// Input: [10, -5, 20, -15, 30]
// Output: [-5,-15]


// 103. Massivni bolish
// Masala: Berilgan massivni ikki qismga boling
// Input: [1, 2, 3, 4, 5]
// Output: [1, 2] va [3, 4, 5]


// 104. So'zlarni alifbo tartibida saralash
// Masala: Berilgan massivdagi so'zlarni alifbo tartibida chiqaring
// Input: ["banana", "apple", "grape"]
// Output: ["apple", "banana", "grape"]


// 105. Elementlarni keyingi qiymatga ozgartirish
// Masala: Har bir element ni bir birlikka os hiring.
// Input: [3,5, 7]
// Output: [4,6,8]


// 106. Element mavjudligini tekshirish
// Masala: Berilgan massivda 10 soni mavjud yoki yơqligini tekshiring.
// Input: [5, 10, 15, 20]
// Output: true


// 107. Elementlarning barcha kombinatsiyalarini hisoblash
// Masala: Berilgan massivdagi barcha elementlarning yig'indisini qo'shib chiqing.
// Input: [1, 2, 3)
// Output: 1+2, 1+3, 2+3 => (3, 4, 5]


// 108. Hech bo'lmaganda bitta qiymat mosligini tekshirish
// Masala: Massivda manfiy son borligini tekshiring
// Input: [5, -10, 15]
// Output: true

// 109. Massiv elementlarini string qilib, birlashtirish
// Masala: Massivni" - " belgisi bilan birlashtiring
// Input: ["apple", "banana", "cherry"]
// Output: "apple -banana -cherry"

// 110. Sonlar ko'paytmasini hisoblash
// Masala: Berilgan massivdagi barcha sonlarning ko'paytmasini hisoblang
// Input: [2, 3, 4]
// Output: 24

// 111. Massiv ichidagi massivlarni tekis qilish (Flatten)
// Masala: Ichida massivlar bo'lgan massivni tekis bir qatorli massivga otkazing
// Input: [[1, 2), [3, 4), [5]]
// Output: [1, 2, 3, 4, 5]

// 112. 33. Murakkab filtratsiya
// Masala: Mas sivdagi obyektlardan yoshi 18 dan katta Va ismida "a" harfi bo'lganlarni
// toping.
// Input: let users =[( name: "Ali", age: 25 ), ( name: "Vali", age: 17), ( name: "Sami", age:
// 20), f name: "John", age: 30)> );
// Output: [( name: "Ali", age: 25 ), ( name: "Sami", age: 20 )]

// 113. Eng uzun sozni topish
// Masala: Berilgan massivdan eng uzun so zni toping
// Input: ["apple", "banana", "cherry", "watermelon"]
// Output: "watermelon

// 114. Massivni aylantirish (Rotate)
// Masala: Massivni o'ngga 2 ta qadamga siljiting.
// Input: [1,2, 3, 4, 5]
// Output: [4, 5, 1, 2, 3]

// 115. Takrorlanmaydigan elementlarni topish
// Masala: Massivdan faqat bir marta qatnashgan elementlarni oling
// Input: [1, 2, 2, 3, 4,4,5]
// Output: [1,3,5]

// 116. Massivni "toza" qilish (Remove Falsy Values)
// Masala: Massivdan false, null, 0, "", undefined, NaN kabi qiymatlarni olib tashlang
// Input: [0, 1, false, 2, ", 3, null, NaN]
// Output: [1,2,3)

// 117. Massivdagi elementlar kombinatsiyasi
// Masala: Massivdagi barcha juftlik kombinatsiyalarni yarating
// Input: [1, 2, 3]
// Output: [[1, 2), [1, 3), [2,3]]

// 118. Massivdagi eng katta va eng kichik sonni topish
// Masala: Massivdagi eng katta va eng kichik sonni toping.
// Input: [10,2,5,8,3]
// Output: Min: 2, Max: 10

// 119. Masala: Massivda birinchi musbat sonni topish
// Input: [-3, -2, -1,0, 1, 2, 3]
// Output: 1
// 1 20. Masala: Massivda 5 ga teng bo'lgan elementning indexini topish
// Input: [1, 2, 3, 4, 5]
// Output: 4

// 121. Masala: Massivda kamida bitta juft son borligini tekshirish
// Input: [1, 3,5, 7]
// Output: false

// 122. Masala: Massivdagi barcha elementlar musbat ekanligini tekshirish
// Input: [1, 2,3, 4]
// Output: true

// 123. Masala: Massivni birlashtirib, stringga aylantirisk
// Input: [1, 2, 3, 4], separator ="-"
// Output: "1-2-3-4'

// 124. Masala: Berilgan ma'lumot array bolishini tekshirisH
// Input: [1,2,3]
// Output: true

// 125. Masala: Massivni bir xil qiymat bilan to'ldirish
// Input: [1, 2,3, 4, 5], value =9
// Output: [9, 9, 9, 9, 9]

// 126. Masala: Massivdagi elementning oxirgi uchrashgan indeksini topist
// Input: [1, 2, 3, 4, 3), target = 3
// Output: 4

// 127. Masala: Massivdagi har bir sonni kvadratiga oshirib, faqat musbat bo'lganlarr
// ajratib olish.
// Input: [-1,2, 3, 4)
// Output: [4, 16]

// 128. Masala: Faoliyatlar bo'yicha eng katta daromadni toping, faqat musbat daron
// bilan.
// Input: [100, -50, 200, 300, -100]
// Output: 600

// 129. Masala: Massivdagi barcha qiymatlarni kvadratga oshirib, umumiy yig'indisin
// hisoblash.
// Input: [1, 2, 3, 4]
// Output: 30

// 130. Masala: Massivdagi elementlarni ob'ektlar ro'yxatiga o'tkazish, har bir element
// kalitga va qiymatga ajratish.
// Input: ["apple", "banana", "cherry"]
// Output: (apple: 1, banana: 2, cherry: 3)

// 131. Masala: Massivdagi obyektlar asosida umumiy statistikalarni olist
// Input: [ price: 30 >, ( price: 20 ), f price: 50 H
// Output: ( totalPrice: 100)

// 132. Masala: Id'si 3 bo'lgan foydalanuvchini topish
// Input: [( id:1, name: "Alice" ), ( id: 2, name: "Bob" ), (id: 3, name: "Charlie" )]
// Output: ( id: 3, name: "Charlie" )

// 133. Masala: Berilgan massivdagi musbat va manfiy sonlar sonini, shuningdek, mu
// sonlar yig'indisini va eng kichik musbat sonni toping.
// Input: [-5, 3, 7, 2, -1,6]
// Output: (positiveCount: 4, negativeCount: 2, positiveSum: 18, smallestPositive: 2)

// 134. Masala: Berilgan massivdagi raqamlarni ularning qiymatiga qarab guruhlash
// har bir guruhdagi raqamlar yig indisini hisoblash,
// Input: [3, 5, 3, 8, 5, 3, 8, 3]
// Output: (3: 15, 5: 10,8: 16)

// 135. Masala: Berilgan massivdagi eng ko'p uchraydigan elementni topish. Agar bi
// nechta elementlar teng ko'p uchrasa, eng kichigini tanlang.
// Input: [1,2, 2,3,3,3, 4,4,4,4]
// Output: 4

// 136. Masala: Har bir foydalanuvch ining yoshini 1 ga oshirib, faqat 18 va undan katta
// yoshdagi foydalanuvchilarni ajratib olish.
// Input: [( name: "Alice", age: 17 ), ( name: "Bob", age: 19 ), ( name: "Charlie", age: 20 )
// Output: [( name: "Bob", age: 20 ), f name: "Charlie", age: 21 )]

// 137. Masala: Nested massivni tekislab, barcha sonlarning yig indisini topish.
// Input: [[1, 2], [3, 4], [5, 6]]
// Output: 21

// 138. Masala: Ikki massivni solishtirib, ikkinchisida mavjud bo'lgan elementlarni birinchi
// massivdan ajratib olish
// Input: [1, 2, 3, 4), [3,4,5, 6]
// Output: [3,4]

// 139. Masala: Berilgan satrlarni massivga ajratib, har bir sozni katta harf bilan
// boshlatish.
// Input: ["hello world", "good morning", "have a nice day"]
// Output: ["Hello World", "Good Morning", "Have A Nice Day"]

// 140. Masala: Berilgan massivdagi faqat musbat sonlarning kvadratlarini olish va ularni
// tartiblangan holda qaytarish.
// Input: [1, -2,3, -4,5]
// Output: [1, 9, 25]

// 141. Masala: Berilgan massivdagi turli xil elementlarning sonini hisoblash.
// Input: [1, 2, 3,4,5,5,6,7,7]
// Output: {1: 1, 2: 1, 3: 1, 4: 1, 5: 2, 6: 1, 7:2}
