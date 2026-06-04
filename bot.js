require("dotenv").config();
const { Telegraf } = require("telegraf");

// El token se obtiene de @BotFather en Telegram y se guarda en .env.
// NUNCA se escribe directo en el código ni se sube a GitHub.
const bot = new Telegraf(process.env.BOT_TOKEN);

// /start -> mensaje de bienvenida
bot.start((ctx) =>
  ctx.reply("¡Hola! Soy un bot de ejemplo. Escribe /ayuda para ver qué puedo hacer.")
);

// /hola -> saludo personalizado con el nombre del usuario
bot.command("hola", (ctx) => {
  const nombre = ctx.from.first_name || "amigo";
  ctx.reply(`¡Hola, ${nombre}!`);
});

// /info -> información del bot
bot.command("info", (ctx) => {
  ctx.reply("Bot de demostración hecho con Node.js y la librería Telegraf.");
});

// /ayuda -> lista de comandos
bot.command("ayuda", (ctx) => {
  ctx.reply(
    [
      "Comandos disponibles:",
      "/hola  - te saludo por tu nombre",
      "/info  - información del bot",
      "/ayuda - muestra esta ayuda",
    ].join("\n")
  );
});

// Cualquier otro texto -> lo repite (eco)
bot.on("text", (ctx) => ctx.reply(`Dijiste: ${ctx.message.text}`));

bot.launch();
console.log("Bot iniciado. Presiona Ctrl+C para detenerlo.");

// Apagado limpio del bot
process.once("SIGINT", () => bot.stop("SIGINT"));
process.once("SIGTERM", () => bot.stop("SIGTERM"));
