// controllers/user.js
import {
  userModel,
  crearUsuario as crearUsuarioModel,
  actualizarUsuario as actualizarUsuarioModel,
  eliminarUsuario as eliminarUsuarioModel,
} from "../models/user.js";

// Obtener todos los usuarios
export const usuarios = async (req, res) => {
  const { data, error } = await userModel.obtenerTodos();

  if (error) {
    return res.status(500).json({
      error: "❌ Error al obtener los usuarios",
      detalle: error.message,
    });
  }

  return res.status(200).json(data);
};

// Crear usuario
export const crearUsuario = async (req, res) => {
  const { nombre, email, rol } = req.body;

  if (!nombre || !email || !rol) {
    return res.status(400).json({
      error: "❌ Faltan datos obligatorios (nombre, email, rol)",
    });
  }

  const { data, error } = await crearUsuarioModel(nombre, email, rol);

  if (error) {
    return res.status(500).json({
      error: "❌ Error al crear el usuario",
      detalle: error.message,
    });
  }

  return res.status(201).json({
    message: "Usuario creado correctamente",
    usuario: data,
  });
};

// Actualizar usuario
export const actualizarUsuario = async (req, res) => {
  const { id } = req.params;
  const { nombre, email, rol } = req.body;

  if (!nombre || !email || !rol) {
    return res.status(400).json({
      error: "❌ Faltan datos obligatorios (nombre, email, rol)",
    });
  }

  const { data, error } = await actualizarUsuarioModel(id, nombre, email, rol);

  if (error) {
    return res.status(500).json({
      error: "❌ Error al actualizar el usuario",
      detalle: error.message,
    });
  }

  return res.status(200).json({
    message: "Usuario actualizado correctamente",
    usuario: data,
  });
};

// Eliminar usuario
export const eliminarUsuario = async (req, res) => {
  const { id } = req.params;

  const { data, error } = await eliminarUsuarioModel(id);

  if (error) {
    return res.status(500).json({
      error: "❌ Error al eliminar el usuario",
      detalle: error.message,
    });
  }

  return res.status(200).json({
    message: "Usuario eliminado correctamente",
    usuario: data,
  });
};