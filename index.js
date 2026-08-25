/*
Aplicación estructurada en carpetas para una API REST completa sobre
contactos, restaurantes y mascotas
*/

// Librerías
require('dotenv').config(); // Carga las variables de .env
const express = require('express');
const mongoose = require('mongoose');

// Parámetros de entorno
const PORT = process.env.PORT || 3000;
const MONGODB_URI = process.env.MONGODB_URI;

// Enrutadores
const mascotas = require(__dirname + '/routes/mascotas');
const restaurantes = require(__dirname + '/routes/restaurantes');
const contactos = require(__dirname + '/routes/contactos');

// Conexión con la BD
mongoose.connect('mongodb://127.0.0.1:27017/contactos');

// Servidor Express
const app = express();

// Middleware para peticiones POST y PUT
// Enrutadores para cada grupo de rutas
app.use(express.json());
app.use('/mascotas', mascotas);
app.use('/restaurantes', restaurantes);
app.use('/contactos', contactos);


// Endpoint de verificación / Health Check
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok', database: mongoose.connection.readyState === 1 ? 'conectado' : 'desconectado' });
});

// Puesta en marcha del servidor
//app.listen(8080);
// Conexión a MongoDB Atlas y arranque del servidor
mongoose.connect(MONGODB_URI)
  .then(() => {
    console.log(' Conectado exitosamente a MongoDB Atlas');
    app.listen(PORT, '0.0.0.0', () => {
      console.log(` Servidor corriendo en el puerto ${PORT}`);
    });
  })
  .catch((err) => {
    console.error(' Error al conectar con MongoDB Atlas:', err.message);
  });