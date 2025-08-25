const express = require("express");
const path = require("path");
const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Dossier statique pour servir les vidéos uploadées
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Import des routes
const authRoutes = require("./routes/auth");
const videoRoutes = require("./routes/videos");
const historyRoutes = require("./routes/history");

// Utilisation des routes
app.use("/auth", authRoutes);
app.use("/videos", videoRoutes);
app.use("/history", historyRoutes);

// Page d'accueil test
app.get("/", (req, res) => {
  res.send("📺 API Gestion Vidéo / Users / Historique est en ligne 🚀");
});

// Gestion des erreurs 404
app.use((req, res) => {
  res.status(404).json({ error: "Route introuvable" });
});

// Lancement serveur
app.listen(PORT, () => {
  console.log(`🚀 Serveur lancé sur http://localhost:${PORT}`);
});
