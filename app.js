const express = require('express');
const app = express();
const PORT = 4000;

// Middleware para recibir JSON
app.use(express.json());

// Importamos las rutas
const userRoutes = require('./routes/users');

// Usamos las rutas
app.use('/users', userRoutes);

// Servidor
app.listen(PORT, () => {
  console.log(`🚗 Servidor de parqueadero corriendo en http://localhost:${PORT}`);
});
