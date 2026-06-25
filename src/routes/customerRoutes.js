// src/routes/customerRoutes.js
import { Router } from 'express';
import { getCustomers, createCustomer, updateCustomer } from '../controllers/customerController.js';

const router = Router();

router.get('/clientes-asaas', getCustomers);
router.post('/clientes-asaas', createCustomer);
router.post('/clientes-asaas/:id', updateCustomer);

export default router;