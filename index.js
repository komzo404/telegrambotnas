import TelegramBot from "node-telegram-bot-api";
import dotenv from "dotenv";
const BOT_TOKEN="8925985954:AAHtSoLrRbhLtFpgIvc5LK7RlToXPRausEQ"
dotenv.config();

const bot = new TelegramBot(process.env.BOT_TOKEN, {
    polling: true,
});

console.log("Bot ishga tushdi 🤖");

bot.onText(/\/start/, (msg) => {
    bot.sendMessage(
        msg.chat.id,
        `👋 Salom!

Men Dev Helper Botman.

Quyidagilardan birini tanlang:`,
        {
            reply_markup: {
                keyboard: [
                    ["HTML", "CSS"],
                    ["JavaScript", "Node.js"],
                    ["React", "Next.js"],
                ],
                resize_keyboard: true,
            },
        }
    );
});
bot.on("message", (msg) => {
    const text = msg.text;

    if (text === "HTML") {
        bot.sendMessage(msg.chat.id,
            "🟧 HTML\n\nHTML — язык разметки. Он отвечает за структуру сайта.");
    }

    if (text === "CSS") {
        bot.sendMessage(msg.chat.id,
            "🟦 CSS\n\nCSS отвечает за красоту сайта: цвета, размеры, анимации.");
    }

    if (text === "JavaScript") {
        bot.sendMessage(msg.chat.id,
            "🟨 JavaScript\n\nJavaScript — язык программирования. Его используют и во Frontend, и в Backend.");
    }

    if (text === "Node.js") {
        bot.sendMessage(msg.chat.id,
            "🟩 Node.js\n\nNode.js позволяет писать серверную часть на JavaScript.");
    }

    if (text === "React") {
        bot.sendMessage(msg.chat.id,
            "⚛ React\n\nReact — библиотека JavaScript для создания пользовательских интерфейсов.");
    }

    if (text === "Next.js") {
        bot.sendMessage(msg.chat.id,
            "▲ Next.js\n\nNext.js — мощный фреймворк на основе React.");
    }
});