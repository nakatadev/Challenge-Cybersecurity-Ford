const bcrypt = require("bcryptjs");

const users = [
  {
    id: "user_admin",
    name: "Administrador Ford Conecta",
    email: "admin@fordconecta.com.br",
    role: "administrador",
    passwordHash: bcrypt.hashSync("Admin@12345", 10),
  },
  {
    id: "user_analista",
    name: "Analista Pos-venda",
    email: "analista@fordconecta.com.br",
    role: "analista",
    passwordHash: bcrypt.hashSync("Analista@12345", 10),
  },
  {
    id: "user_cliente",
    name: "Cliente App",
    email: "cliente@fordconecta.com.br",
    role: "usuario",
    passwordHash: bcrypt.hashSync("Cliente@12345", 10),
  },
];

function findUserByEmail(email) {
  return users.find((user) => user.email === email);
}

function findUserById(id) {
  return users.find((user) => user.id === id);
}

module.exports = {
  findUserByEmail,
  findUserById,
};

