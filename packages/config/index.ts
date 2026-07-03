import dotenv from "dotenv";
import path from "path";

dotenv.config({
  path: path.join(__dirname, "/.env"),
});

export * from "./types.ts";
export * from "./backendConfig.ts";
