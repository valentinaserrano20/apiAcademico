const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
    res.json({
        "mensaje": "Este es el programa de gestion academico",
    });
})

app.get('/Aprendices', (req, res) => {
    res.json([
        {
            "nombre": "Sergio",
            "id": "2",
        },
        {
            "nombre": "Leidy",
            "id": "3",
        },
        {
            "nombre": "valentina",
            "id": "4",
        },
        {
            "nombre": "Jhonatan",
            "id": "5",
        },
        {
            "nombre": "Dylan",
            "id": "6",
        },
        {
            "nombre": "Santiago",
            "id": "7",
        },
    ]);
})

app.get('/Programas', (req, res) => {
    res.json([
        {
        "nombre": "Analisis y Desarrollo de software",
        "id": "1",
        "categoria": "informatica",
        },
        {
        "nombre": "Operacion y mantenimiento Electromecanico",
        "id": "2",
        "categoria": "Electrica y mecanica",
        },
        {
        "nombre": "Redes y telecomunicaciones",
        "id": "3",
        "categoria": "REdes e informatica",
        }
]);
})

app.listen(port, () => {
    console.log(`El servidor está siendo (escuchado) o activo por el puerto: ${port}`);
})