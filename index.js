import express from "express";
import cors from "cors";
import 'dotenv/config';
import productsRouter from './src/routes/products.routes.js';
import authRoutes from './src/routes/auth.routes.js';

const app = express();
const PORT = process.env.PORT || 3000;

// ==========================================
// MIDDLEWARES Y ARCHIVOS ESTÁTICOS
// ==========================================

// Configuración global de CORS
app.use(cors({
  origin: (origin, callback) => {
    if (!origin || origin === `http://localhost:${PORT}`) {
      callback(null, true);
    } else {
      callback(new Error("No permitido por CORS"));
    }
  },
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));

// Permitir lectura de cuerpos JSON
app.use(express.json());

// Middleware de logging para mostrar el método y la URL de cada 
// request recibido.
app.use((req, res, next) => {
    console.log(`Datos recibidos: ${req.method} ${req.url}`);
    next();
})

// ==========================================
// VINCULACIÓN DE RUTAS MODULARES
// ==========================================
app.use('/api/auth', authRoutes); // Login disponible en: http://localhost:3000/api/auth/login
app.use(productsRouter);          // Tus rutas de productos

// ==========================================
// MANEJO DE RUTAS NO ENCONTRADAS (404)
// ==========================================
app.use((req, res) => {
  res.status(404).json({ error: "Ruta no encontrada" });
});

// ==========================================
// ARRANQUE DEL SERVIDOR
// ==========================================
app.listen(PORT, () => {
  console.log(`=================================================`);
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
  console.log(`🔗 URL Local: http://localhost:${PORT}`);
  console.log(`=================================================`);
});