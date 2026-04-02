const { Telegraf } = require('telegraf');
const { message } = require('telegraf/filters');
require('dotenv').config();

const wishing = "Hello! I'm your friendly Telegram bot. I can respond to stickers, greetings, and provide help when needed.";

const bot = new Telegraf(process.env.BOT_TOKEN);

// /start command
bot.start((ctx) => ctx.reply('Welcome!'));

// /wish command
bot.command('wish', (ctx) => ctx.reply(wishing));

// sticker handler
bot.on(message('sticker'), (ctx) => ctx.reply('👾'));

bot.launch();

console.log("Bot is running...");