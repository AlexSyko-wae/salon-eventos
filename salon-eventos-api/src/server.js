import { app } from "./app.js";
import { config } from "./config.js";
import "./db.js";

app.listen(config.port, "0.0.0.0", () => {
  console.log(`API disponible en http://localhost:${config.port}`);
});
