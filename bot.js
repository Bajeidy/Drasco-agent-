const TelegramBot = require('node-telegram-bot-api');

// Mets ici le token de ton bot
const token = '6355049375:AAGWDOXK7TPlvOLRgiXu45zgYwIdIX_n4ko';

const bot = new TelegramBot(token, { polling: true });

bot.on('message', (msg) => {
  const chatId = msg.chat.id;
  const text = msg.text || '';

  if (text === '/start') {
    bot.sendMessage(chatId, 'Bonjour, je suis ton bot Drasco !');
  } else {
    bot.sendMessage(chatId, 'Tu as dit : ' + text);
  }
});

console.log('Bot Telegram démarré...');
