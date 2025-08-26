// Datos en memoria (puedes cambiarlos luego a BD)
let users = [
  { cedula: "123", placa: "AAA111", correo: "usuario1@mail.com" },
  { cedula: "456", placa: "BBB222", correo: "usuario2@mail.com" },
  { cedula: "789", placa: "CCC333", correo: "usuario3@mail.com" },
  { cedula: "101", placa: "DDD444", correo: "usuario4@mail.com" },
  { cedula: "202", placa: "EEE555", correo: "usuario5@mail.com" }
];

// Registrar nuevo usuario
const registerUser = (req, res) => {
  const { cedula, placa, correo } = req.body;

  // Verificar si ya existe
  const exists = users.find(user => user.cedula === cedula || user.placa === placa);
  if (exists) {
    return res.status(400).json({ mensaje: "Usuario ya registrado 🚫" });
  }

  // Registrar nuevo
  const nuevoUsuario = { cedula, placa, correo };
  users.push(nuevoUsuario);

  res.json({ mensaje: "Usuario registrado correctamente ✅", usuario: nuevoUsuario });
};

// Login
const loginUser = (req, res) => {
  const { cedula, placa } = req.body;

  const usuario = users.find(user => user.cedula === cedula && user.placa === placa);

  if (!usuario) {
    return res.status(404).json({ mensaje: "No registrado 🚨 | Genere escáner" });
  }

  res.json({ mensaje: "Ingreso permitido ✅", correo: usuario.correo });
};

// Obtener todos los usuarios
const getUsers = (req, res) => {
  res.json({ usuarios: users });
};

module.exports = { registerUser, loginUser, getUsers };
