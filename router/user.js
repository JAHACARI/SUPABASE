import { Router } from "express";

// importar controladores
import {
  usuarios,
  crearUsuario,
  actualizarUsuario,
  eliminarUsuario,
} from "../controllers/user.js";

const router = Router();

// obtener usuarios
router.get("/", usuarios);

// crear usuario
router.post("/crear", crearUsuario);

// actualizar usuario
router.put("/actualizar/:id", actualizarUsuario);

// eliminar usuario
router.delete("/eliminar/:id", eliminarUsuario);

export default router;