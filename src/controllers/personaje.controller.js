const personajeService = require("../service/personaje.service");

const getAll = (req, res) => {
    try {
        const personajes = personajeService.getAllPersonajes();

        res.status(200).json(personajes);
    } catch (error) {
        console.error("Error al obtener personajes:", error);
        res.status(500).json({
        message: "Error interno del servidor al obtener los personajes"
        });
    }
};

const getById = (req, res) => {
    try {
        const id = parseInt(req.params.id);

        const personaje = personajeService.getPersonajeById(id);

        if (!personaje) {
        return res.status(404).json({
            message: "Personaje no encontrado"
        });
        }

        res.status(200).json(personaje);
    } catch (error) {
        console.error("Error al obtener personaje por ID:", error);
        res.status(500).json({
        message: "Error interno del servidor al obtener el personaje"
        });
    }
};

const create = (req, res) => {
    try {
        const { nombre, actor, edad, ocupacion, estado, fraseIconica, grupo } = req.body;

        if (!nombre || !actor || !edad || !ocupacion || !estado || !fraseIconica || !grupo) {
        return res.status(400).json({
            message: "Faltan datos obligatorios para crear el personaje"
        });
        }

        if (isNaN(edad)) {
        return res.status(400).json({
            message: "La edad debe ser un valor numerico"
        });
        }

    const nuevoPersonaje = personajeService.createPersonaje({
        nombre,
        actor,
        edad: Number(edad),
        ocupacion,
        estado,
        fraseIconica,
        grupo
        });

    res.status(201).json({
        message: "Personaje creado correctamente",
        data: nuevoPersonaje
        });
    } catch (error) {
        console.error("Error al crear personaje:", error);
        res.status(500).json({
        message: "Error interno del servidor al crear el personaje"
        });
    }
};

const update = (req, res) => {
    try {
        const id = parseInt(req.params.id);
        const { nombre, actor, edad, ocupacion, estado, fraseIconica, grupo } = req.body;

        if (edad !== undefined && isNaN(edad)) {
        return res.status(400).json({
            message: "La edad debe ser un valor numerico"
        });
        }

    const personajeActualizado = personajeService.updatePersonaje(id, {
        nombre,
        actor,
        edad: edad !== undefined ? Number(edad) : edad,
        ocupacion,
        estado,
        fraseIconica,
        grupo
    });

    if (!personajeActualizado) {
        return res.status(404).json({
            message: "Personaje no encontrado"
        });
    }

    res.status(200).json({
        message: "Personaje actualizado correctamente",
        data: personajeActualizado
        });
    } catch (error) {
        console.error("Error al actualizar personaje:", error);
        res.status(500).json({
        message: "Error interno del servidor al actualizar el personaje"
        });
    }
};

const remove = (req, res) => {
    try {
        const id = parseInt(req.params.id);

        const personajeEliminado = personajeService.deletePersonaje(id);

        if (!personajeEliminado) {
        return res.status(404).json({
            message: "Personaje no encontrado"
        });
    }

    res.status(200).json({
        message: "Personaje eliminado correctamente",
        data: personajeEliminado
    });
    } catch (error) {
    console.error("Error al eliminar personaje:", error);
    res.status(500).json({
        message: "Error interno del servidor al eliminar el personaje"
    });
    }
};

module.exports = {
    getAll,
    getById,
    create,
    update,
    remove
};