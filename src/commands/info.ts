import "dotenv/config";
import { Command } from "../handlers/cmd_handler";

const info: Command = {
  name: "info",
  description: "Gives information about the server",
  execute(message, args) {

    message.reply(process.env.SERVER_IP || "❌ Server IP not configured.");
  },
};

export default info;