const db = require("../db");

const History = {
  // Ajouter ou mettre à jour historique
  saveProgress: (user_id, video_id, progress, callback) => {
    // Vérifie si entrée déjà existante
    db.get(
      "SELECT * FROM history WHERE user_id = ? AND video_id = ?",
      [user_id, video_id],
      (err, row) => {
        if (err) return callback(err);

        if (row) {
          // Mise à jour
          db.run(
            "UPDATE history SET progress = ?, viewed_at = CURRENT_TIMESTAMP WHERE user_id = ? AND video_id = ?",
            [progress, user_id, video_id],
            function (err) {
              if (err) return callback(err);
              callback(null, { updated: true });
            }
          );
        } else {
          // Insertion
          db.run(
            "INSERT INTO history (user_id, video_id, progress) VALUES (?, ?, ?)",
            [user_id, video_id, progress],
            function (err) {
              if (err) return callback(err);
              callback(null, { id: this.lastID });
            }
          );
        }
      }
    );
  },

  // Récupérer l’historique d’un user
  findByUser: (user_id, callback) => {
    db.all(
      "SELECT h.id, h.progress, h.viewed_at, v.title, v.file_path " +
      "FROM history h JOIN videos v ON h.video_id = v.id " +
      "WHERE h.user_id = ? ORDER BY h.viewed_at DESC",
      [user_id],
      (err, rows) => {
        if (err) return callback(err);
        callback(null, rows);
      }
    );
  }
};

module.exports = History;
