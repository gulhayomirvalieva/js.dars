// const TelegramBot = require("node-telegram-bot-api"); //Telegram bot kutubxonasini ulash buyrugi.
// require("dotenv").config(); //.env faylida yozilgan maxfiy ma’lumotlarni (token, API kalit, parol va boshqalar) automatik tarzda o‘qib berish vazifasini bajaradi

// const token = process.env.BOTTOKEN; //.env faylda saqlangan Telegram bot tokenini olish uchun ishlatiladi.
// let bot = new TelegramBot(token, { polling: true }); //🔹 new TelegramBot(...)
// //Bu — node-telegram-bot-api kutubxonasidagi TelegramBot klassidan yangi bot obyektini yaratadi.
// // token Bu — siz .env fayldan olgan bot tokeni. Telegram sizning botingizni aynan shu token orqali taniydi.
// //{ polling: true } Bu — bot qanday qilib xabarlarni qabul qilishini belgilaydi.

// bot.on("message", (msg) => {
//   //on — bu event listener, ya’ni hodisani tinglovchi metod.
//   //message bu — Telegram foydalanuvchisidan kelgan har qanday xabarni bildiradi.
//   //msg — bu Telegram foydalanuvchisining yuborgan xabari haqida barcha ma’lumotlarni o‘z ichiga olgan obyekt.
//   //| `msg.text`            | Foydalanuvchi yozgan matn (masalan: `"salom"`).
//   //| `msg.chat.id`         | Javob yuboriladigan chat ID.
//   //| `msg.from.first_name` | Foydalanuvchi ismi.
//   //| `msg.from.username`   | Telegram username (agar mavjud bo‘lsa).
//   //| `msg.from.id`         | Foydalanuvchi Telegram ID si.
//   //| `msg.date`            | Xabar yuborilgan vaqt.

//   let chatID = msg.chat.id;
//   let firstName = msg.from.first_name;

//   bot.sendMessage(
//     //bot.message - Bu metod orqali siz Telegram foydalanuvchisiga javob xabar yuborasiz.
//     chatID, //Bu yerda msg.chat.id orqali xabar yuborgan foydalanuvchining ID sini olayapsiz.
//     ` Assalomu alaykum <b><i>${firstName}</i></b>, Bizdan nima xizmat shef?`,
//     {
//       parse_mode: "HTML", //telegramga yuborayotgan matnni HTML formatida ko‘rsat degan buyruq.
//       reply_markup: {
//         //1.Reply keyboard — pastdan, klaviatura o‘rnida chiqadigan tugmalar
//         //2.Inline keyboard — matn ostida chiqadigan tugmalar
//         //keyboard:
//         inline_keyboard: [
//           [
//             { text: "📦 Mahsulotlar", callback_data: "product" },
//             { text: "📊 Mahsulotlaringiz", callback_data: "shop" },
//           ],
//           [
//             { text: "📦 hisob", callback_data: "xistory" },
//             { text: "📊 tarix", callback_data: "data" },
//           ],
//         ],
//         resize_keyboard: true, //reply keyboard ni ekran o‘lchamiga moslashtirish uchun ishlatiladi.
//         //resize_keyboard faqat reply keyboard uchun ishlaydi, inline_keyboard uchun emas.
//       },
//     }
//   );
// });
///////////////////////////////////////////////////////////////////////////////////////////////////////
// 1. Telegram bot kutubxonasini chaqiramiz
const TelegramBot = require('node-telegram-bot-api');

// 2. Muhit o‘zgaruvchilarini o‘qish uchun dotenv ni chaqiramiz
require('dotenv').config();

// 3. Bot tokenini .env fayldan olamiz
const token = process.env.BOTTOKEN;

// 4. Botni yaratamiz va polling (xabarlarni doimiy tekshirish) rejimida ishga tushiramiz
const bot = new TelegramBot(token, { polling: true });

// 5. Botga foydalanuvchi xabar yuborganida quyidagi kod ishlaydi
bot.on('message', (msg) => {
  // 5.1. Chat identifikatorini olamiz (kimga javob berish kerak)
  const chatId = msg.chat.id;

  // 5.2. Foydalanuvchining ismini olamiz, agar yo‘q bo‘lsa "Do‘st" deb olamiz
  const firstName = msg.from.first_name || 'Do‘st';

  // 5.3. Foydalanuvchiga xabar yuboramiz va inline tugmalar chiqaramiz
  bot.sendMessage(
    chatId,
    `Assalomu alaykum, <b>${firstName}</b>! Nima qilamiz?`,  // HTML formatda salom
    {
      parse_mode: 'HTML',  // HTML formatda yozamiz
      reply_markup: {
        // Inline tugmalar — matn ostida chiqadi, bosilganda callback_data yuboradi
        inline_keyboard: [
          [
            { text: '📦 Mahsulotlar', callback_data: 'products' },  // 1-tugma
            { text: '📊 Statistika', callback_data: 'stats' }     // 2-tugma
          ],
          [
            { text: '☎️ Biz bilan aloqa', callback_data: 'contact' }  // 3-tugma
          ]
        ]
      }
    }
  );
});

// 6. Inline tugma bosilganda ishlaydigan qism
bot.on('callback_query', (callbackQuery) => {
  // 6.1. Tugmani bosgan foydalanuvchining xabar ma'lumotlarini olamiz
  const msg = callbackQuery.message;

  // 6.2. Chat ID sini olamiz (kimga javob beramiz)
  const chatId = msg.chat.id;

  // 6.3. Bosilgan tugmaning callback_data qiymatini olamiz
  const data = callbackQuery.data;

  // 6.4. Tugma qiymatiga qarab javob yuboramiz
  if (data === 'products') {
    bot.sendMessage(chatId, '📦 Siz mahsulotlar bo‘limidasiz.');
  } else if (data === 'stats') {
    bot.sendMessage(chatId, '📊 Bu yerda siz statistikani ko‘rishingiz mumkin.');
  } else if (data === 'contact') {
    bot.sendMessage(chatId, '☎️ Biz bilan bog‘lanish: +998 90 123 45 67');
  }

  // 6.5. Tugma bosilgani haqida Telegramga xabar beramiz (loading tugaydi)
  bot.answerCallbackQuery(callbackQuery.id);
});
