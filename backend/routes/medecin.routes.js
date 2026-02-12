const express = require("express");
const db = require("../db");
const router = express.Router();

// AFFICHER
router.get("/", (req, res) => {
  db.query("SELECT * FROM medecin", (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});

// AJOUTER
router.post("/", (req, res) => {
  const { nom, prenom, specialite, telephone, email } = req.body;

  const sql = `
    INSERT INTO medecin (nom, prenom, specialite, telephone, email)
    VALUES (?, ?, ?, ?, ?)
  `;

  db.query(sql, [nom, prenom, specialite, telephone, email],
    (err, result) => {
      if (err) return res.status(500).json(err);

      res.json({
        message: "Médecin ajouté avec succès",
        id: result.insertId
      });
    }
  );
});

// MODIFIER
router.put("/:id", (req, res) => {
  const sql = "UPDATE medecin SET ? WHERE id_medecin = ?";
  db.query(sql, [req.body, req.params.id], err => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Médecin modifié" });
  });
});

// RECHERCHER PAR ID
router.get("/:id", (req, res) => {
  db.query(
    "SELECT * FROM medecin WHERE id_medecin = ?",
    [req.params.id],
    (err, result) => {
      if (err) return res.status(500).json(err);
      if (result.length === 0)
        return res.status(404).json({ message: "Introuvable" });

      res.json(result[0]);
    }
  );
});

module.exports = router;
