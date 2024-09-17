const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();
const PORT = process.env.DB_PORT
const HOST = process.env.DB_HOST;

const app = express();
app.use(cors({
  origin: 'http://localhost:5175',
  methods: ['GET', 'POST'],
  credentials: true
}));

const server = require('http').createServer(app);


mongoose.connect("mongodb+srv://admin:admin@atlascluster.ayyrm.mongodb.net/previouslyOn?tls=true ", { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('Connecté à MongoDB'))
  .catch(err => console.error('Erreur de connexion à MongoDB:', err));


server.listen(PORT, HOST, () => {
  console.log(`Server running on http://${HOST}:${PORT}`);
});