// server.js
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import customerRoutes from './src/routes/customerRoutes.js';

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// Suas rotas MVC
app.use('/api', customerRoutes);

// Deixe APENAS esta linha declarando o PORT
const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`🚀 Servidor MVC rodando perfeitamente na porta ${PORT}`);
});