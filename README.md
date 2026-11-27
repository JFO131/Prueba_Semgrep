# Mini proyecto: Express + SQLite

Backend con una sola tabla (`usuarios`) y un solo endpoint (`POST /usuarios`).

## Cómo correrlo

```bash
npm install
npm start
```

## Probar el endpoint

```bash
curl -X POST http://localhost:3000/usuarios \
  -H "Content-Type: application/json" \
  -d '{"nombre":"Julian","correo":"julian@correo.com"}'
```

Respuesta esperada (201):

```json
{ "id": 1, "nombre": "Julian", "correo": "julian@correo.com" }
```

Errores: 400 (faltan datos), 409 (correo repetido).
