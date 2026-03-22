# API REST - The Big Bang Theory 🧪

---------- 

## DEMO YouTube

*https://youtu.be/015P9fHZBuo*

----------

## 📌 Descripción

Este proyecto consiste en una API REST desarrollada con Node.js y Express, que permite gestionar personajes de la serie *The Big Bang Theory*.

La aplicación implementa operaciones CRUD (Crear, Leer, Actualizar y Eliminar) utilizando un archivo JSON como sistema de persistencia de datos, simulando el comportamiento de una base de datos.

---

## 🚀 Tecnologías utilizadas

- Node.js
- Express
- JavaScript (CommonJS)
- JSON (como almacenamiento de datos)

---

## 📁 Estructura del proyecto

src/
├── controllers/
├── data/
├── middlewares/
├── models/
├── routes/
├── service/
├── utils/
└── index.js


---

## ⚙️ Instalación

1. Clonar el repositorio o descargar el proyecto

2. Instalar dependencias:

npm install


## 💫 Ejecución 

# Modo desarrollo

    npm run dev

# Modo producción

    npm start

# Servidor Dispobible en:

    http://localhost:3000



## 📡 Endpoints disponibles 


🔹 Obtener todos los personajes

    GET /api/personajes

🔹 Obtener personaje por ID

    GET /api/personajes/:id

    Ejemplo:
    GET /api/personajes/1

🔹 Crear personaje

    POST /api/personajes

    Body (JSON):

    {
        "nombre": "Leslie Winkle",
        "actor": "Sara Gilbert",
        "edad": 34,
        "ocupacion": "Fisica",
        "estado": "Activo",
        "fraseIconica": "Dumbass.",
        "grupo": "Secundarios"
    }

🔹 Actualizar personaje

    PUT /api/personajes/:id

    Ejemplo:
    PUT /api/personajes/2

    Body (JSON):

        {
             "estado": "Casado"
        }

🔹 Eliminar personaje

    DELETE /api/personajes/:id

    Ejemplo:
    DELETE /api/personajes/8




