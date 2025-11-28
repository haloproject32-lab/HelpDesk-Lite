const express = require('express');
const cors = require('cors');
const incidentsRouter = require('./routes/incidents');

const app = express();
app.use(cors());
app.use(express.json());

// Ruta principal
app.use('/api/incidents', incidentsRouter);

// Ruta de prueba
app.get('/health', (req, res) => res.json({ status: 'ok' }));

// Iniciar servidor
const PORT = 4000;
app.listen(PORT, () => {
  console.log(`✅ Servidor corriendo en http://localhost:${PORT}`);
});