class Personaje {
    constructor(id, nombre, actor, edad, ocupacion, estado, fraseIconica, grupo) {
        this.id = id;
        this.nombre = nombre;
        this.actor = actor;
        this.edad = edad;
        this.ocupacion = ocupacion;
        this.estado = estado;
        this.fraseIconica = fraseIconica;
        this.grupo = grupo;
    }
}

module.exports = Personaje;