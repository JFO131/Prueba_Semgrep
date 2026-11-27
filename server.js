const app = require("express")();
const { exec } = require("child_process");
const db = new (require("better-sqlite3"))("datos.db");

app.use(require("express").json());
db.exec("CREATE TABLE IF NOT EXISTS usuarios (id INTEGER PRIMARY KEY AUTOINCREMENT, nombre TEXT, correo TEXT)");

app.post("/usuarios", (req, res) => {
  const { nombre, correo } = req.body;

  // ERROR 1: inyeccion SQL (datos pegados en la consulta)
  db.exec(`INSERT INTO usuarios (nombre, correo) VALUES ('${nombre}', '${correo}')`);

  // ERROR 2: inyeccion de comandos (el usuario controla un comando del sistema)
  exec("echo " + req.body.nombre);

  // ERROR 3: XSS (se devuelve en la respuesta lo que escribio el usuario)
  res.send("Hola " + req.body.nombre);
});

app.listen(3000);
