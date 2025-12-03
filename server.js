const express = require('express');
const cors = require('cors');
require('dotenv').config();

const authRoutes = require('./routes/auth');
const noticiasRoutes = require('./routes/noticias');
const galeriaRoutes = require('./routes/galeria');

const app = express();
const PORT = process.env.PORT || 4000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rutas
app.use('/api/auth', authRoutes);
app.use('/api/noticias', noticiasRoutes);
app.use('/api/galeria', galeriaRoutes);

// Ruta principal
app.get('/', (req, res) => {
  res.json({
    mensaje: 'API funcionando correctamente',
    version: '1.0.0',
    endpoints: {
      auth: {
        register: 'POST /api/auth/register',
        login: 'POST /api/auth/login'
      },
      noticias: {
        getAll: 'GET /api/noticias',
        getById: 'GET /api/noticias/:id',
        create: 'POST /api/noticias',
        update: 'PUT /api/noticias/:id',
        delete: 'DELETE /api/noticias/:id'
      },
      galeria: {
        getAll: 'GET /api/galeria',
        getById: 'GET /api/galeria/:id',
        create: 'POST /api/galeria',
        update: 'PUT /api/galeria/:id',
        delete: 'DELETE /api/galeria/:id',
        categorias: 'GET /api/galeria/categorias/all'
      }
    }
  });
});

// Manejo de rutas no encontradas
app.use((req, res) => {
  res.status(404).json({ error: 'Ruta no encontrada' });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://127.0.0.1:${PORT}`);
});