import dotenv from "dotenv";
dotenv.config();

import { App } from "./app";
import { config } from "./config/config";

(async () => {
  try {
    const appInstance = new App();
    await appInstance.start();

    const port = config.port;
    appInstance.getApp().listen(port, () => {
      console.log(`Servidor corriendo en http://localhost:${port} 🚀`);
    });

    const shutdown = async () => {
      console.log("Cerrando servidor...");
      await appInstance.stop();
      process.exit(0);
    };

    process.on("SIGINT", shutdown);
    process.on("SIGTERM", shutdown);
  } catch (err) {
    console.error("Error arrancando la app:", err);
    process.exit(1);
  }
})();
