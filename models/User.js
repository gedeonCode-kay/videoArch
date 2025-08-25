const db = require("../db");
const bcrypt = require("bcryptjs");

const User = {
  // Créer un utilisateur
  create: (name, email, password, role = "user", callback) => {
    const hashed = bcrypt.hashSync(password, 10);
    db.run(
      "INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)",
      [name, email, hashed, role],
      function (err) {
        if (err) return callback(err);
        callback(null, { id: this.lastID, name, email, role });
      }
    );
  },

  // Trouver par email
  findByEmail: (email, callback) => {
    db.get("SELECT * FROM users WHERE email = ?", [email], (err, row) => {
      if (err) return callback(err);
      callback(null, row);
    });
  },

  // Trouver par ID
  findById: (id, callback) => {
    db.get("SELECT * FROM users WHERE id = ?", [id], (err, row) => {
      if (err) return callback(err);
      callback(null, row);
    });
  },

  // Lister tous les users
  all: (callback) => {
    db.all("SELECT id, name, email, role, created_at FROM users", [], (err, rows) => {
      if (err) return callback(err);
      callback(null, rows);
    });
  },

  // Supprimer un user
  delete: (id, callback) => {
    db.run("DELETE FROM users WHERE id = ?", [id], function (err) {
      if (err) return callback(err);
      callback(null, { deletedID: id });
    });
  }
};

module.exports = User;
