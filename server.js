// server.js
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import customerRoutes from './src/routes/customerRoutes.js';

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api', customerRoutes);

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`🚀 Servidor MVC rodando na porta ${PORT}`);
});