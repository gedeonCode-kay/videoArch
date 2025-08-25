const express = require("express");
const db = require("../db");
const jwt = require("jsonwebtoken");

const router = express.Router();
const SECRET = "my_secret_key";

function auth(req, res, next) {
  const token = req.headers["authorization"];
  if (!token) return res.status(403).json({ error: "No token" });

  jwt.verify(token, SECRET, (err, user) => {
    if (err) return res.status(403).json({ error: "Invalid token" });
    req.user = user;
    next();
  });
}

// Ajouter / mettre à jour historique
router.post("/add", auth, (req, res) => {
  const { video_id, progress } = req.body;
  db.run("INSERT INTO history (user_id, video_id, progress) VALUES (?, ?, ?) ON CONFLICT(user_id, video_id) DO UPDATE SET progress=?",
    [req.user.id, video_id, progress, progress],
    function(err) {
      if (err) return res.status(400).json({ error: err.message });
      res.json({ message: "Historique mis à jour" });
    }
  );
});

// Récupérer historique
router.get("/", auth, (req, res) => {
  db.all("SELECT h.*, v.title FROM history h JOIN videos v ON h.video_id = v.id WHERE h.user_id = ? ORDER BY h.viewed_at DESC",
    [req.user.id],
    (err, rows) => {
      if (err) return res.status(400).json({ error: err.message });
      res.json(rows);
    }
  );
});

module.exports = router;
