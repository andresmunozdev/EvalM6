const Personaje = require("../models/personaje");
const { readJSON, writeJSON } = require("../utils/file.util");

const getAllPersonajes = () => {
    const personajes = readJSON();
    return personajes;
};

const getPersonajeById = (id) => {
    const personajes = readJSON();
    const personaje = personajes.find((p) => p.id === id);

    return personaje || null;
};

const createPersonaje = (data) => {
    const personajes = readJSON();

    const newId =
        personajes.length > 0
        ? Math.max(...personajes.map((p) => p.id)) + 1
        : 1;

    const nuevoPersonaje = new Personaje(
    newId,
    data.nombre,
    data.actor,
    data.edad,
    data.ocupacion,
    data.estado,
    data.fraseIconica,
    data.grupo
    );

    personajes.push(nuevoPersonaje);
    writeJSON(personajes);

    return nuevoPersonaje;
};

const updatePersonaje = (id, data) => {
    const personajes = readJSON();

    const index = personajes.findIndex((p) => p.id === id);

    if (index === -1) {
        return null;
    }

    personajes[index] = {
    ...personajes[index],
    ...data,
    id: personajes[index].id
    };

    writeJSON(personajes);

    return personajes[index];
};

const deletePersonaje = (id) => {
    const personajes = readJSON();

    const personaje = personajes.find((p) => p.id === id);

    if (!personaje) {
        return null;
    }

    const personajesFiltrados = personajes.filter((p) => p.id !== id);

    writeJSON(personajesFiltrados);

    return personaje;
};

module.exports = {
    getAllPersonajes,
    getPersonajeById,
    createPersonaje,
    updatePersonaje,
    deletePersonaje
};