import { Cliente } from "./classes.js";
import { apiUrl, criarItemCliente, validarCliente } from "./utils.js";

const form = document.getElementById("formCliente");
const lista = document.getElementById("listaClientes");

// carregar clientes
async function carregarClientes() {
  const resposta = await fetch(apiUrl);
  const clientes = await resposta.json();

  lista.innerHTML = clientes
    .map(criarItemCliente) // programação funcional ✔
    .join("");
}

// cadastrar
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const cliente = new Cliente(
    document.getElementById("nome").value,
    document.getElementById("email").value
  );

  if (!validarCliente(cliente)) {
    alert("Preencha todos os campos!");
    return;
  }

  await fetch(apiUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(cliente),
  });

  form.reset();
  carregarClientes();
});

// excluir (delegação de eventos ✔)
lista.addEventListener("click", async (e) => {
  if (e.target.classList.contains("excluir")) {
    const id = e.target.dataset.id;

    if (confirm("Deseja excluir este cliente?")) {
      await fetch(`${apiUrl}/${id}`, { method: "DELETE" });
      carregarClientes();
    }
  }
});

// inicialização
carregarClientes();
