import { Command } from "../handlers/cmd_handler";

const echo: Command = {
  name: "echo",
  description: "Repeats what you say",
  execute(message, args) {
    if (args.length === 0) {
      message.reply("❌ You need to provide text to echo!");
      return;
    }
    message.reply(args.join(" "));
  },
};

export default echo;
