export const fetchCustomersFromAsaas = async () => {
  const url = "https://api.asaas.com/v3/customers";
  const options = {
    method: "GET", 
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

export const createCustomerInAsaas = async (customerData) => {
  const url = "https://api.asaas.com/v3/customers";
  const options = {
    method: "POST", 
    headers: {
      accept: "application/json",
      "User-Agent": "NomeDaSuaAplicacao/1.0.0",
      "content-type": "application/json",
      access_token: process.env.ASAAS_API_KEY,
    },
    body: JSON.stringify(customerData),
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

export const updateCustomerInAsaas = async (id, customerData) => {
  const url = `https://api.asaas.com/v3/customers/${id}`;
  const options = {
    method: "PUT",
    headers: {
      accept: "application/json",
      "User-Agent": "NomeDaSuaAplicacao/1.0.0",
      "content-type": "application/json",
      access_token: process.env.ASAAS_API_KEY,
    },
    body: JSON.stringify(customerData),
  };

  const response = await fetch(url, options);
  if (!response.ok) {
    const errorBody = await response.json().catch(() => ({}));
    throw new Error(errorBody.errors?.[0]?.description || "Erro ao atualizar.");
  }
  return await response.json();
};