const express = require("express");
const { readJSON } = require("./utils/file.util");
const personajeService = require("./service/personaje.service");
const personajeRoutes = require("./routes/personaje.routes");
const errorHandler = require("./middlewares/error.middleware");


const app = express();
const PORT = 3000;

// MDW que va a leer JSON
app.use(express.json());

// Ruta de prueba
app.get("/", (req, res) => {
    res.status(200).json({
        message: "API de The Big Bang Theory funcionando correctamente"
    });
});

app.use("/api/personajes", personajeRoutes);

// Middleware de manejo de errores
app.use(errorHandler);

// Rutas de prueba para validar JSON 
// app.get("/test-json", (req, res) => {
//     const personajes = readJSON();
//     res.status(200).json(personajes);
// });

// app.get("/test-service", (req, res) => {
//     const personajes = personajeService.getAllPersonajes();
//     res.status(200).json(personajes);
// });

// Levantar servidor
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
