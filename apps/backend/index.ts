import express from "express";
import { BACKEND_PORT } from "zapier-config";

const app = express();

app.listen(BACKEND_PORT, () => {
  console.log("listening on port ", BACKEND_PORT);
});
