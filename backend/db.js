const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Metisdtn1",       // mets ton mot de passe si tu en as un
  database: "gestion_cabinet"
});

db.connect(err => {
  if (err) {
    console.error("Erreur MySQL :", err);
  } else {
    console.log("Connecté à MySQL ✅");
  }
});

module.exports = db;
