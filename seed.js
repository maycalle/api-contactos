/**
 * Script de siembra (Seed) para MongoDB Atlas
 * Uso: node seed.js
 */

require('dotenv').config();
const mongoose = require('mongoose');

// Cargar modelos existentes del proyecto
const Contacto = require(__dirname + '/models/contacto.js');
const Restaurante = require(__dirname + '/models/restaurante');
const Mascota = require(__dirname + '/models/mascota');

// Datos de prueba iniciales
const contactosData = [
  { nombre: "Juan Perez", telefono: "112233445", edad: 23 },
  { nombre: "Ana Gómez", telefono: "987654321", edad: 30 }
];

const restaurantesData = [
  { nombre: "Vips", direccion: "C/ Restaurantes", telefono: "112233445" },
  { nombre: "Ginos", direccion: "Av. Principal 12", telefono: "912345678" }
];

const mascotasData = [
  { nombre: "Nora", tipo: "perro" },
  { nombre: "Milo", tipo: "gato" }
];

async function seed() {
  try {
    if (!process.env.MONGODB_URI) {
      throw new Error('MONGODB_URI no está definida en el archivo .env');
    }

    console.log('Conectando a MongoDB Atlas...');
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Conexión exitosa.');

    // Limpieza previa
    await Contacto.deleteMany({});
    await Restaurante.deleteMany({});
    await Mascota.deleteMany({});

    // Inserción de datos
    await Contacto.insertMany(contactosData);
    await Restaurante.insertMany(restaurantesData);
    await Mascota.insertMany(mascotasData);

    console.log('Base de datos poblada con éxito: contactos, restaurantes y mascotas.');
  } catch (error) {
    console.error('Error en seed:', error.message);
  } finally {
    await mongoose.connection.close();
    process.exit(0);
  }
}

seed();