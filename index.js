// index.js
import express from "express";
import dotenv from "dotenv";
import { conectaDB } from "./db/db.js";
import userRouter from "./router/user.js";

dotenv.config();
conectaDB();

const app = express();

app.use(express.json());

// Ruta principal
app.get("/", (req, res) => {
  res.json({
    mensaje: "Bienvenido a mi API",
    estado: "en línea",
    version: "1.0.0",
  });
});

// ←←← RUTAS DE USUARIOS (¡Esto faltaba!)
app.use("/usuarios", userRouter);

// Definir puerto
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en el puerto ${PORT}`);
  console.log(`📂 Ruta de usuarios: http://localhost:${PORT}/usuarios`);
  console.log(`📂 Ruta principal: http://localhost:${PORT}/`);
});