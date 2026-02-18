const { Client, GatewayIntentBits } = require('discord.js');
const express = require("express");

const app = express();
app.get("/", (req, res) => res.send("Bot is alive!"));
app.listen(3000, () => console.log("Web server running"));

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

let rooms = {
  room1: [],
  room2: [],
  room3: [],
  room4: []
};

client.on("ready", () => console.log(`Logged in as ${client.user.tag}`));

client.on("messageCreate", message => {
  if (message.author.bot) return;

  const args = message.content.split(" ");
  const command = args[0];

  if (command === "!add") {
    const room = args[1];
    if (!rooms[room]) return message.reply("That room does not exist.");
    if (!rooms[room].includes(message.author.id)) rooms[room].push(message.author.id);
    message.channel.send(`${message.author.username} joined ${room}`);
  }

  if (command === "!leave") {
    const room = args[1];
    if (rooms[room]) rooms[room] = rooms[room].filter(id => id !== message.author.id);
    message.channel.send(`${message.author.username} left ${room}`);
  }

  if (command === "!rooms") {
    let text = "**Current Rooms:**\n";
    for (const room in rooms) text += `${room}: ${rooms[room].length} players\n`;
    message.channel.send(text);
  }
});

client.login(process.env.TOKEN);

