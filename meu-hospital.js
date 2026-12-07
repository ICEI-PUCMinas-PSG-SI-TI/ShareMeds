let estoque = [];
let hospitalAtual = null;
let editandoId = null;

window.addEventListener("load", carregar);

async function carregar() {
  try {
    const [hospitais, lista] = await Promise.all([
      api("/hospitais"),
      api("/estoque"),
    ]);
    hospitalAtual = await obterHospitalLogado(hospitais);
    estoque = lista
      .filter((medicamento) =>
        medicamento.hospitalId
          ? String(medicamento.hospitalId) === String(hospitalAtual.id)
          : medicamento.hospital === hospitalAtual.nome
      )
      .sort((a, b) =>
        String(a.medicamento).localeCompare(String(b.medicamento), "pt-BR")
      );
    document.getElementById("nome-hospital").textContent =
      hospitalAtual.nome;
    desenhar();
  } catch (erro) {
    console.error(erro);
    hospitalAtual = null;
    estoque = [];
    document.getElementById("lista-estoque").innerHTML = '<p class="vazio">Não foi possível carregar o estoque.</p>';
    document.getElementById("nome-hospital").textContent = "—";
    document.getElementById("resumo-estoque").textContent =
      "Não foi possível carregar o estoque.";
    mostrarAviso("Não foi possível carregar o estoque deste hospital.");
  }
}

function abaixoDoMinimo(m) {
  return Number(m.quantidade) <= Number(m.estoqueMinimo);
}

function pertenceAoHospital(medicamento) {
  if (!hospitalAtual) return false;
  return medicamento.hospitalId
    ? String(medicamento.hospitalId) === String(hospitalAtual.id)
    : medicamento.hospital === hospitalAtual.nome;
}

function desenhar() {
  const termo = document.getElementById("busca-estoque").value.trim().toLowerCase();
  const soBaixo = document.getElementById("so-baixo").checked;
  const lista = estoque.filter((m) =>
    String(m.medicamento).toLowerCase().includes(termo) &&
    (!soBaixo || abaixoDoMinimo(m))
  );

  const abaixo = estoque.filter(abaixoDoMinimo).length;
  document.getElementById("resumo-estoque").textContent =
    estoque.length + " medicamentos cadastrados · " + abaixo + " abaixo do mínimo";

  const caixa = document.getElementById("lista-estoque");
  if (lista.length === 0) {
    caixa.innerHTML = '<p class="vazio">Nenhum medicamento encontrado.</p>';
    return;
  }
  caixa.innerHTML = lista
    .map((m) => {
      const etiqueta = Number(m.quantidade) === 0
        ? '<span class="tag alta">Fora de estoque</span>'
        : abaixoDoMinimo(m) ? '<span class="tag media">Estoque baixo</span>' : "";
      const validade = m.validade ? formatarVencimento(m.validade) : "não informada";
      const detalhe = escapar(String(m.quantidade)) + " " + escapar(m.unidade) +
        " · val. " + escapar(validade) + " · mín. " +
        escapar(String(m.estoqueMinimo)) + " " + escapar(m.unidade);
      const id = escapar(String(m.id));
      const acao = String(editandoId) === String(m.id)
        ? `<form class="form-qtd" data-id="${id}" novalidate>
             <input type="number" min="0" step="1" id="nova-quantidade" value="${escapar(String(m.quantidade))}" aria-label="Nova quantidade">
             <button type="submit" class="btn pequeno">Salvar</button>
             <button type="button" class="btn claro pequeno" data-acao="cancelar">Cancelar</button>
             <div class="erro" id="erro-quantidade"></div>
           </form>`
        : `<button type="button" class="btn" data-acao="alterar" data-id="${id}">Alterar quantidade</button>`;
      const remover = `<button type="button" class="btn pequeno perigo" data-acao="remover" data-id="${id}">Excluir</button>`;
      return `<div class="card item-estoque">
        <div class="nome">${escapar(m.medicamento)} ${etiqueta}<small>${detalhe}</small></div>
        <div class="acoes-estoque">${acao}${remover}</div>
      </div>`;
    })
    .join("");
  if (editandoId !== null) {
    const campo = document.getElementById("nova-quantidade");
    if (campo) campo.focus();
  }
}

document.getElementById("busca-estoque").addEventListener("input", desenhar);

document.getElementById("so-baixo").addEventListener("change", desenhar);

document.getElementById("lista-estoque").addEventListener("click", async (e) => {
  const btn = e.target.closest("button[data-acao]");
  if (!btn) return;
  if (btn.dataset.acao === "remover") {
    const medicamento = estoque.find(
      (item) => String(item.id) === String(btn.dataset.id)
    );
    await removerMedicamento(medicamento, btn);
    return;
  }
  editandoId = btn.dataset.acao === "alterar" ? btn.dataset.id : null;
  desenhar();
});

async function removerMedicamento(medicamento, botao) {
  if (!medicamento || !pertenceAoHospital(medicamento)) {
    mostrarAviso("Medicamento não pertence ao estoque deste hospital.");
    return;
  }

  const confirmar = window.confirm(
    `Remover ${medicamento.medicamento} (${medicamento.quantidade} ${medicamento.unidade}) do estoque?`
  );
  if (!confirmar) return;

  const id = String(medicamento.id);
  botao.disabled = true;
  try {
    await api("/estoque/" + encodeURIComponent(id), {
      method: "DELETE",
    });
    estoque = estoque.filter((item) => String(item.id) !== id);
    if (String(editandoId) === id) editandoId = null;
    desenhar();
    mostrarAviso("Medicamento removido do estoque.");
  } catch (erro) {
    console.error(erro);
    botao.disabled = false;
    mostrarAviso("Não foi possível remover o medicamento do estoque.");
  }
}

document.getElementById("lista-estoque").addEventListener("submit", async (e) => {
  e.preventDefault();
  const id = e.target.dataset.id;
  const medicamento = estoque.find((item) => String(item.id) === String(id));
  if (
    !medicamento ||
    !pertenceAoHospital(medicamento)
  ) {
    mostrarAviso("Medicamento não pertence ao estoque deste hospital.");
    return;
  }
  const texto = document.getElementById("nova-quantidade").value.trim();
  const quantidade = Number(texto);
  if (texto === "" || !Number.isInteger(quantidade) || quantidade < 0) {
    document.getElementById("erro-quantidade").textContent = "Informe um número inteiro maior ou igual a zero.";
    return;
  }
  try {
    await api("/estoque/" + encodeURIComponent(id), {
      method: "PATCH",
      body: JSON.stringify({ quantidade }),
    });
    editandoId = null;
    await carregar();
    mostrarAviso("Quantidade atualizada!");
  } catch (erro) {
    console.error(erro);
    mostrarAviso("Erro ao atualizar a quantidade.");
  }
});
