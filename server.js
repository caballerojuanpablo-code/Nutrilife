const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();

app.use(express.json());
const carpetaFrontend = ['Front end', 'Fronend', 'frontend']
  .map(nombre => path.join(__dirname, nombre))
  .find(ruta => fs.existsSync(ruta));
app.use(express.static(carpetaFrontend));

const archivo = path.join(__dirname, 'data', 'mensajes.json');
const archivoProductos = path.join(__dirname, 'data', 'Productos.json');

app.get('/api/productos', (req, res) => {
  try {
    const contenido = fs.readFileSync(archivoProductos, 'utf8');
    const productos = JSON.parse(contenido);
    res.json(Array.isArray(productos) ? productos : []);
  } catch (error) {
    res.status(500).json({ error: 'No fue posible cargar los productos' });
  }
});

app.post('/api/contacto', (req, res) => {
  const { nombre, correo, interes, mensaje } = req.body;
  if (!nombre || !/^\S+@\S+\.\S+$/.test(correo)) {
    return res.status(400).json({ error: 'Datos inválidos' });
  }
  let lista = [];
  if (fs.existsSync(archivo)) {
    const contenido = fs.readFileSync(archivo, 'utf8').trim();
    if (contenido) {
      try {
        const datos = JSON.parse(contenido);
        lista = Array.isArray(datos) ? datos : [];
      } catch (error) {
        return res.status(500).json({ error: 'El archivo de mensajes no es valido' });
      }
    }
  }
  lista.push({ nombre, correo, interes, mensaje, fecha: new Date().toISOString() });
  fs.writeFileSync(archivo, JSON.stringify(lista, null, 2), 'utf8');
  res.json({ ok: true });
});

app.listen(3000, () => console.log('Nutrilife en http://localhost:3000'));