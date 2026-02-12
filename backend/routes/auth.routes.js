const express = require("express");
const db = require("../db");
const router = express.Router();

router.post("/login", (req, res) => {
  const { email, mot_de_passe, role } = req.body;

  if (!email.endsWith("@mail.com")) {
    return res.status(400).json({ message: "Email invalide" });
  }

  const sql = `
    SELECT id, nom, prenom, role
    FROM utilisateur
    WHERE email = ? AND mot_de_passe = ? AND role = ?
  `;

  db.query(sql, [email, mot_de_passe, role], (err, result) => {
    if (err) return res.status(500).json(err);

    if (result.length === 0) {
      return res.status(401).json({ message: "Accès refusé" });
    }

    res.json({
      message: "Connexion réussie",
      utilisateur: result[0]
    });
  });
});

module.exports = router;
