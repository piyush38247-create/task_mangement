import "reflect-metadata";
import dotenv from "dotenv";
import app from "./app.js";
import { AppDataSource } from "./config/database.js";

dotenv.config();

const PORT = Number(process.env.PORT) || 5000;

async function server() {
  try {
    await AppDataSource.initialize();

    console.log("Database Connected Successfully");

    app.listen(PORT, () => {
      console.log(` Server Running On Port ${PORT}`);
    });
  } catch (error) {
    console.error(" Database Connection Failed");
    console.error(error);

    process.exit(1);
  }
}

server();