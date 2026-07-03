import dotenv from "dotenv";
import path from "path";

console.log(path.join(__dirname, "/.env"));

dotenv.config({
  path: path.join(__dirname, "/.env"),
});

export const BACKEND_PORT = process.env.PRIMARY_BACKEND_PORT;
export const HOOKS_PORT = process.env.HOOKS_PORT;

console.log(BACKEND_PORT);
