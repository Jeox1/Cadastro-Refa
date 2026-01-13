export const apiUrl =
  "https://crudcrud.com/api/643f8542d87b480ab795bf7eeaf77180/clientes";

// cria item da lista
export const criarItemCliente = (cliente) => `
  <li>
    ${cliente.nome} - ${cliente.email}
    <button data-id="${cliente._id}" class="excluir">Excluir</button>
  </li>
`;

// valida cliente
export const validarCliente = (cliente) =>
  cliente.nome !== "" && cliente.email !== "";
