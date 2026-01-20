// ⚠️ Substitua pela URL exibida no output `api_url`
const API_URL = "https://SEU_API_ID.execute-api.us-east-1.amazonaws.com";

// Carrega itens ao abrir a página
document.addEventListener("DOMContentLoaded", () => {
  loadItems();
});

// Buscar itens (GET /items)
async function loadItems() {
  try {
    const response = await fetch(`${API_URL}/items`);
    const items = await response.json();

    const list = document.getElementById("itemsList");
    list.innerHTML = "";

    items.forEach(item => {
      const li = document.createElement("li");
      li.textContent = item.content.S;
      list.appendChild(li);
    });
  } catch (error) {
    console.error("Erro ao carregar itens", error);
  }
}

// Criar item (POST /items)
async function createItem() {
  const input = document.getElementById("contentInput");
  const content = input.value.trim();

  if (!content) return;

  try {
    await fetch(`${API_URL}/items`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ content })
    });

    input.value = "";
    loadItems();
  } catch (error) {
    console.error("Erro ao criar item", error);
  }
}
