import { Client, GatewayIntentBits, Events } from "discord.js";
import "dotenv/config";
import { cmd_handler } from "./handlers/cmd_handler";

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
});

const handler = new cmd_handler();
const prefix = process.env.PREFIX || "!";

client.once(Events.ClientReady, (readyClient) => {
  console.log(`✅ Logged in as ${readyClient.user.tag}`);
});

client.on(Events.MessageCreate, (message) => {
  if (message.author.bot) return;
  handler.handle(message, prefix);
});

client.login(process.env.DISCORD_TOKEN);
