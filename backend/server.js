const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", require("./routes/auth.routes"));
app.use("/api/medecins", require("./routes/medecin.routes"));
app.use('/assets', express.static('assets'));


app.listen(3000, () => {
  console.log("Serveur lancé sur http://localhost:3000 🚀");
});
