import { fetchCustomersFromAsaas, createCustomerInAsaas, updateCustomerInAsaas } from '../models/customerModel.js'; 

export const getCustomers = async (req, res) => {
  try {
    const data = await fetchCustomersFromAsaas();
    // console.log("Clientes listados com sucesso:", data);
    res.status(200).json(data);
  } catch (error) {
    console.error("Erro no CustomerController (Listagem):", error.message);
    res.status(500).json({ error: "Não foi possível obter os clientes." });
  }
};

export const createCustomer = async (req, res) => {
  try {
    const { name, cpfCnpj } = req.body || {}; 

    if (!name || !cpfCnpj) {
      return res.status(400).json({ error: "Nome e CPF/CNPJ são obrigatórios." });
    }

    const newCustomer = await createCustomerInAsaas(req.body);

    res.status(201).json(newCustomer);
  } catch (error) {
    console.error("Erro no CustomerController (Cadastro):", error.message);
    res.status(400).json({ error: error.message });
  }
};

export const updateCustomer = async (req, res) => {
  try {
    const { id } = req.params; 
    const updatedCustomer = await updateCustomerInAsaas(id, req.body);
    res.status(200).json(updatedCustomer);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};