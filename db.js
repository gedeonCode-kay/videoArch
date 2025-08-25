const sqlite3 = require("sqlite3").verbose();
const bcrypt = require("bcryptjs");
const db = new sqlite3.Database("./database.sqlite");

// Création des tables
db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    email TEXT UNIQUE,
    password TEXT,
    role TEXT DEFAULT 'user',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS videos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT,
    description TEXT,
    file_path TEXT,
    user_id INTEGER,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(user_id) REFERENCES users(id)
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS history (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    video_id INTEGER,
    progress REAL DEFAULT 0,
    viewed_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(user_id) REFERENCES users(id),
    FOREIGN KEY(video_id) REFERENCES videos(id)
  )`);
});

// ⚡ Création admin par défaut si non existant
const DEFAULT_ADMIN_EMAIL = "admin@admin.com";
const DEFAULT_ADMIN_PASS = "admin123";

db.get("SELECT * FROM users WHERE email = ?", [DEFAULT_ADMIN_EMAIL], (err, row) => {
  if (!row) {
    const hashed = bcrypt.hashSync(DEFAULT_ADMIN_PASS, 10);
    db.run(
      "INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)",
      ["Super Admin", DEFAULT_ADMIN_EMAIL, hashed, "admin"],
      function (err) {
        if (err) console.error("❌ Erreur création admin :", err.message);
        else console.log("✅ Admin par défaut créé :", DEFAULT_ADMIN_EMAIL, "/", DEFAULT_ADMIN_PASS);
      }
    );
  } else {
    console.log("ℹ️ Admin déjà existant :", row.email);
  }
});

module.exports = db;
