import mongoose from "mongoose";
import { config } from "../config/config";

let connected = false;

export const connectDB = async (): Promise<void> => {
  if (connected) return;

  try {
    await mongoose.connect(config.mongoUri, { serverSelectionTimeoutMS: 5000 } as mongoose.ConnectOptions);
    connected = true;
    console.log("Conectado a MongoDB");
  } catch (error) {
    console.error("Error de conexión a MongoDB:", error);
    throw error;
  }
};

export const disconnectDB = async (): Promise<void> => {
  if (!connected) return;

  await mongoose.disconnect();
  connected = false;
  console.log("Desconectado de MongoDB");
};
