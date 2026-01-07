const express = require("express");
// const cors = require("cors");
const bodyParser = require("body-parser");
const globalError = require("./middleware/errorMiddleware.js");
const authRoutes = require('./Routers/authRoutes');
require("./config/connecct");
const dotenv = require("dotenv");
dotenv.config({ path: "config.env" });
const path = require("path");

const app = express();


app.use(express.json());
app.use(bodyParser.json());
app.use(globalError);
app.use('/api/auth', authRoutes);

// Configuration pour servir des fichiers statiques (par exemple, des images)
app.use(express.static(path.join(__dirname, "/images")));
app.use("/images", express.static("./images"));
// Gestion des erreurs - Route non trouvée
app.use((req, res, next) => {
  res.status(404).json({ message: "Page not found" });
});

// Gestion des erreurs génériques
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: "Something went wrong!" });
});

// Démarrage du serveur
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
