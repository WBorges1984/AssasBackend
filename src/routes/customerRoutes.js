// src/routes/customerRoutes.js
import { Router } from 'express';
import { getCustomers, createCustomer } from '../controllers/customerController.js';

const router = Router();

// Define a rota e vincula ao método do Controller
router.get('/clientes-asaas', getCustomers);
router.post('/clientes-asaas', createCustomer);

export default router;