const app = require("express")();
const db = new (require("better-sqlite3"))("datos.db");

app.use(require("express").json());
db.exec("CREATE TABLE IF NOT EXISTS usuarios (id INTEGER PRIMARY KEY AUTOINCREMENT, nombre TEXT, correo TEXT)");

app.post("/usuarios", (req, res) => {
  const { nombre, correo } = req.body;
  // ERROR A PROPOSITO: los datos se pegan directo en la consulta (inyeccion SQL)
  db.exec(`INSERT INTO usuarios (nombre, correo) VALUES ('${nombre}', '${correo}')`);
  res.status(201).json({ nombre, correo });
});

app.listen(3000);
