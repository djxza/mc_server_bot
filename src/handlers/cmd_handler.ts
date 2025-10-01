import { Message } from "discord.js";
import fs from "fs";
import path from "path";

export interface Command {
  name: string; // command name
  description?: string;
  execute: (message: Message, args: string[]) => void;
}

export class cmd_handler {
  private commands = new Map<string, Command>();

  constructor() {
    this.loadCommands();
  }

  private loadCommands() {
    const commandsPath = path.join(__dirname, "../commands");
    const commandFiles = fs.readdirSync(commandsPath).filter(f => f.endsWith(".ts") || f.endsWith(".js"));

    for (const file of commandFiles) {
      const filePath = path.join(commandsPath, file);
      const commandModule = require(filePath);
      const command: Command = commandModule.default;

      if (command && command.name) {
        this.commands.set(command.name, command);
        console.log(`✅ Loaded command: ${command.name}`);
      }
    }
  }

  public handle(message: Message, prefix: string) {
    if (!message.content.startsWith(prefix)) return;

    const args = message.content.slice(prefix.length).trim().split(/ +/);
    const commandName = args.shift()?.toLowerCase();

    if (!commandName) return;

    const command = this.commands.get(commandName);
    if (!command) return;

    try {
      command.execute(message, args);
    } catch (err) {
      console.error(err);
      message.reply("❌ There was an error executing that command.");
    }
  }
}
