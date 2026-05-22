# API Académico

## ¿Qué pasos realizaste desde la creación de la carpeta hasta la ejecución del servidor?

1. **Verificar Node.js:** Revisar que tengamos instalado Node.js en la consola con el comando `node -v`.
2. **Verificar NPM:** Revisar que tengamos instalado npm con el comando `npm -v`.
3. **Inicializar proyecto:** Inicializamos el proyecto generando el archivo `package.json` con el comando `npm init -y`.
4. **instalamos Express** Agregamos express.js a nuestro proyecto con el comando `npm install express` el cual se agregará como dependencia al `package.json`.
5. **Script package.json** Modificamos el script para que pueda correr con `npm run dev` cambiando el `test` por `"dev": "node index.js"` siendo index.js el main del package.
6. **Index.js** Agregamos nuestro archivo main siendo el nombre referencial, lo importante es que sea el mismo que se llama en el `package.json` y en el contenido nos dirigimos a la pagina de express y agregamos el codigo que nos indica su homepage:
````
const express = require('express')
const app = express()
const port = 3000

app.get('/', (req, res) => {
  res.send("Hello World!")
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
````
## ¿Qué función cumple el archivo package.json?
Gestiona las dependencias y crea nuevos scripts para el manejo del codigo

## ¿Qué ocurre al ejecutar npm install?
descarga por asi decirlo las dependencias creando una carpeta llamada `node_modules` y un archivo llamado `package-lock.json`

## ¿Qué significa que el servidor esté “escuchando” en un puerto?
Significa que nuestra informacion va a ser mostrada por medio de ese puerto, ya que esta por asi decirlo, activo para la informacion que se le añada.

## ¿Qué sucede internamente cuando accedes a http://localhost:3000/?
El servidor lee la solicitud que se envia por medio del puerto y muestra la informacion de forma local

## ¿Qué diferencia existe entre cada ruta creada?
Cada ruta tiene informacion distinta dependiendo lo que el sistema quiera mostrar, por ejemplo en la ruta `/aprendices` no va a haber lo mismo que en la ruta `/programas`

## ¿Qué papel cumplen los parámetros request y response?
El request es la peticion que la el frontend o el cliente y el response es la respuesta del backend hacia ellos

## ¿Qué dificultades encontraste?
En el `package.json` no puedo usar `"type": "module"` ya que se usa predeterminado `"type": "commonjs"`

## ¿Qué aprendiste que no habías comprendido completamente en la parte teórica?
La explicacion fue bastante clara y me ayudo, en la practica los errores fueron por cosas que no recordaba de teoria

## ¿Por qué es importante estructurar bien un proyecto desde el inicio?
Si un proyecto no se estructura bien desde el principio es imposible que sea escalable ya que va a haber demasiada redundancia de codigo y no se podran optimizar procesos ya que no es reutilizable.
