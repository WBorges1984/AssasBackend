import { fetchCustomersFromAsaas, createCustomerInAsaas } from '../models/customerModel.js'; 

export const getCustomers = async (req, res) => {
  try {
    const data = await fetchCustomersFromAsaas();
    console.log("Clientes listados com sucesso:", data);
    res.status(200).json(data);
  } catch (error) {
    console.error("Erro no CustomerController (Listagem):", error.message);
    res.status(500).json({ error: "Não foi possível obter os clientes." });
  }
};

export const createCustomer = async (req, res) => {
  try {
    // CORRIGIDO: Desestruturação segura. Se req.body for nulo, o app não cai.
    const { name, cpfCnpj } = req.body || {}; 

    if (!name || !cpfCnpj) {
      return res.status(400).json({ error: "Nome e CPF/CNPJ são obrigatórios." });
    }

    // Passa o corpo completo da requisição para o Model
    const newCustomer = await createCustomerInAsaas(req.body);

    res.status(201).json(newCustomer);
  } catch (error) {
    console.error("Erro no CustomerController (Cadastro):", error.message);
    res.status(400).json({ error: error.message });
  }
};