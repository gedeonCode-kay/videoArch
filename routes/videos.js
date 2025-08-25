const express = require("express");
const multer = require("multer");
const db = require("../db");
const jwt = require("jsonwebtoken");

const router = express.Router();
const SECRET = "my_secret_key";

// Middleware auth
function auth(req, res, next) {
  const token = req.headers["authorization"];
  if (!token) return res.status(403).json({ error: "No token" });

  jwt.verify(token, SECRET, (err, user) => {
    if (err) return res.status(403).json({ error: "Invalid token" });
    req.user = user;
    next();
  });
}

// Upload config
const storage = multer.diskStorage({
  destination: "./uploads/",
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname)
});
const upload = multer({ storage });

// Ajouter une vidéo
router.post("/upload", auth, upload.single("video"), (req, res) => {
  const { title, description } = req.body;
  const file_path = req.file.path;

  db.run("INSERT INTO videos (title, description, file_path, user_id) VALUES (?, ?, ?, ?)",
    [title, description, file_path, req.user.id],
    function(err) {
      if (err) return res.status(400).json({ error: err.message });
      res.json({ id: this.lastID, title, description, file_path });
    }
  );
});

// Liste vidéos
router.get("/", (req, res) => {
  db.all("SELECT * FROM videos ORDER BY created_at DESC", [], (err, rows) => {
    if (err) return res.status(400).json({ error: err.message });
    res.json(rows);
  });
});

module.exports = router;
