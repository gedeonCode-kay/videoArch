const db = require("../db");

const Video = {
  // Créer une vidéo
  create: (title, description, file_path, user_id, callback) => {
    db.run(
      "INSERT INTO videos (title, description, file_path, user_id) VALUES (?, ?, ?, ?)",
      [title, description, file_path, user_id],
      function (err) {
        if (err) return callback(err);
        callback(null, { id: this.lastID, title, description, file_path, user_id });
      }
    );
  },

  // Récupérer toutes les vidéos
  all: (callback) => {
    db.all("SELECT * FROM videos ORDER BY created_at DESC", [], (err, rows) => {
      if (err) return callback(err);
      callback(null, rows);
    });
  },

  // Récupérer une vidéo par ID
  findById: (id, callback) => {
    db.get("SELECT * FROM videos WHERE id = ?", [id], (err, row) => {
      if (err) return callback(err);
      callback(null, row);
    });
  },

  // Supprimer une vidéo
  delete: (id, callback) => {
    db.run("DELETE FROM videos WHERE id = ?", [id], function (err) {
      if (err) return callback(err);
      callback(null, { deletedID: id });
    });
  }
};

module.exports = Video;
