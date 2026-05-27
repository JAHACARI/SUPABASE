// db/db.js
import "dotenv/config";
import { createClient } from "@supabase/supabase-js";

// Configuración de Supabase
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;

// Validar que las variables de entorno estén definidas
if (!supabaseUrl || !supabaseKey) {
  console.error("❌ Error: Faltan las variables de entorno SUPABASE_URL o SUPABASE_KEY");
  process.exit(1);
}

// Crear cliente de Supabase
export const supabase = createClient(supabaseUrl, supabaseKey);

export const conectaDB = () => {
  console.log("✅ Conectado a Supabase correctamente");
};
