// src/models/customerModel.js

// 1. FUNÇÃO DE LISTAR (GET) - Não pede nome, não tem body!
export const fetchCustomersFromAsaas = async () => {
  const url = "https://api.asaas.com/v3/customers";
  const options = {
    method: "GET", // <-- CERTIFIQUE-SE QUE ESTÁ 'GET'
    headers: {
      accept: "application/json",
      "User-Agent": "NomeDaSuaAplicacao/1.0.0",
      access_token: process.env.ASAAS_API_KEY,
    },
  };

  const response = await fetch(url, options);

  if (!response.ok) {
    const errorBody = await response.json().catch(() => ({}));
    console.log("🚨 DETALHES DO ERRO DA LISTAGEM:", JSON.stringify(errorBody, null, 2));
    
    const errorMessage = errorBody.errors?.[0]?.description || `Erro: ${response.status}`;
    throw new Error(errorMessage);
  }

  return await response.json();
};

// 2. FUNÇÃO DE CADASTRAR (POST) - Essa sim envia o body com o name!
export const createCustomerInAsaas = async (customerData) => {
  const url = "https://api.asaas.com/v3/customers";
  const options = {
    method: "POST", // <-- ESSA É POST
    headers: {
      accept: "application/json",
      "User-Agent": "NomeDaSuaAplicacao/1.0.0",
      "content-type": "application/json",
      access_token: process.env.ASAAS_API_KEY,
    },
    body: JSON.stringify(customerData), // Aqui vai o nome, cpf, etc.
  };

  const response = await fetch(url, options);

  if (!response.ok) {
    const errorBody = await response.json().catch(() => ({}));
    console.log("🚨 DETALHES DO ERRO DO CADASTRO:", JSON.stringify(errorBody, null, 2));
    
    const errorMessage = errorBody.errors?.[0]?.description || `Erro: ${response.status}`;
    throw new Error(errorMessage);
  }

  return await response.json();
};