# Demo · Bot de Telegram

Bot de Telegram sencillo que responde a comandos básicos (`/hola`, `/info`,
`/ayuda`) y repite cualquier mensaje de texto. Proyecto de demostración para
mostrar el manejo de la API de Telegram con Node.js.

## Tecnologías
- Node.js
- Telegraf (librería para bots de Telegram)
- dotenv (variables de entorno)

## Cómo obtener un token
1. En Telegram, busca a **@BotFather**.
2. Envía `/newbot` y sigue los pasos.
3. Copia el token que te da.

## Cómo ejecutarlo
```bash
npm install
cp .env.example .env       # pega tu token dentro de .env
npm start
```
Luego abre tu bot en Telegram y escríbele `/ayuda`.

## Comandos
- `/start` — mensaje de bienvenida
- `/hola` — saludo personalizado
- `/info` — información del bot
- `/ayuda` — lista de comandos

## Autor
José Antonio Soto Castrejón
