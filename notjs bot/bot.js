const TelegramBot = require("node-telegram-bot-api");

// Bot tokeningizni yozing
const token = "SIZNING_BOT_TOKENINGIZ";

// Botni ishga tushirish
const bot = new TelegramBot(token, { polling: true });

// Start komandasi uchun
bot.onText(/\/start/, (msg) => {
  const chatId = msg.chat.id;
  bot.sendMessage(
    chatId,
    "Assalomu alaykum! Men SMMni rivojlantirish uchun yordam beraman!"
  );
});

// Test xabar yuborish
document.getElementById("sendMessage").addEventListener("click", () => {
  bot.sendMessage(123456789, "Bu test xabar!"); // 123456789 - o'z chat IDingiz
  document.getElementById("response").innerText = "Test xabar yuborildi!";
});

// Foydalanuvchi /help komandasini yuborganda
bot.onText(/\/help/, (msg) => {
  const chatId = msg.chat.id;
  const message = `
    Assalomu alaykum! SMM bo‘yicha yordam berishga tayyorman! 😊
    1. **Maqsadni aniqlash** - SMMning dastlabki qadamlaridan biri.
    2. **Kontentni rejalashtirish** - Muntazam va qiziqarli postlar.
    3. **Reklama kampaniyalarini tashkil qilish** - Taqdimotlar va targ‘ibotlar.
    4. **Statistikani tahlil qilish** - Yangi strategiyalarni ishlab chiqish uchun.

Yana savollar bo‘lsa, yozing!`;
  bot.sendMessage(chatId, message);
});
// HTML formasi orqali feedback yuborish
document.getElementById('feedbackForm').addEventListener('submit', (e) => {
  e.preventDefault();
  
  const feedback = document.getElementById('feedback').value;
  
  // Foydalanuvchidan olingan feedbackni Telegram botga yuborish
  const chatId = '123456789'; // Bu yerda o'z chat IDingizni yozing
  bot.sendMessage(chatId, `Yangi feedback: ${feedback}`);
  
  document.getElementById('response').innerText = 'Fikr muvaffaqiyatli yuborildi!';
  document.getElementById('feedback').value = '';  // Formani tozalash
});
// Reklama statistikasi
bot.onText(/\/stats/, (msg) => {
  const chatId = msg.chat.id;
  
  // Tahlil qilish uchun oddiy ma'lumotlar (masalan, faollik)
  const stats = `
    Joriy reklama kampaniyasining statistikasi:
    - Postlar soni: 45
    - O‘rtacha like soni: 120
    - Foydalanuvchilar soni: 2000

Statistikalar va tahlillar uchun boshqa savollar bormi?`;
  
  bot.sendMessage(chatId, stats);
});
