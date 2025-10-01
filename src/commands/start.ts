import { exec } from "child_process";
import "dotenv/config";
import { Command } from "../handlers/cmd_handler";

const start: Command = {
  name: "start",
  description: "Starts the Minecraft server",
    execute(message, args) {
        exec("java " + process.env.SERVER_JAR_PATH);
    },
}

export default start;