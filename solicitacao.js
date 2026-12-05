// Tela: Nova Solicitação

const form = document.getElementById("form-solicitacao");

const campos = [
  "medicamento",
  "quantidade",
  "unidade",
  "modalidade",
  "urgencia",
  "justificativa"
];

const nomes = {
  emprestimo: "Empréstimo",
  doacao: "Doação",
  alta: "Alta",
  media: "Média",
  baixa: "Baixa"
};

let editandoId = null;
let solicitacoes = [];

const parametros = new URLSearchParams(location.search);

const medicamentoDaUrl = parametros.get("medicamento");
const hospitalDaUrl = parametros.get("hospital");
const unidadeDaUrl = parametros.get("unidade");

window.addEventListener("load", async () => {
  mostrarMedicamentoDaUrl();
  ajustarFormulario();
  await carregarSolicitacoes();
});

function mostrarMedicamentoDaUrl() {
  if (medicamentoDaUrl) {
    document.getElementById("medicamento").value = medicamentoDaUrl;
    document.getElementById("nome-medicamento").textContent =
      medicamentoDaUrl;

    if (unidadeDaUrl) {
      document.getElementById("unidade").value = unidadeDaUrl;
    }
  } else {
    document.getElementById("nome-medicamento").textContent =
      "nenhum selecionado";
  }
}

function ajustarFormulario() {
  const semMedicamento =
    editandoId === null && !medicamentoDaUrl;

  form
    .querySelectorAll(
      "input, select, textarea, button[type=submit]"
    )
    .forEach((el) => {
      if (el.type !== "hidden") {
        el.disabled = semMedicamento;
      }
    });

  document.getElementById(
    "aviso-medicamento"
  ).hidden = !semMedicamento;
}

async function carregarSolicitacoes() {
  try {
    const response = await fetch(
      `http://localhost:3000/solicitacoes?medicamento=${encodeURIComponent(
        medicamentoDaUrl
      )}`
    );

    solicitacoes = await response.json();

    desenharTabela();
  } catch (erro) {
    console.error(erro);
    mostrarAviso(
      "Não foi possível carregar as solicitações."
    );
  }
}

function desenharTabela() {
  const corpo =
    document.getElementById("corpo-solicitacoes");

  if (solicitacoes.length === 0) {
    corpo.innerHTML = `
      <tr>
        <td colspan="7" class="vazio">
          Nenhuma solicitação cadastrada.
        </td>
      </tr>
    `;
    return;
  }

  corpo.innerHTML = solicitacoes
    .map(
      (s) => `
      <tr>
        <td>${formatarData(s.data)}</td>

        <td>
          ${escapar(s.medicamento)}
          ${
            s.hospital
              ? `<small class="hosp">${escapar(
                  s.hospital
                )}</small>`
              : ""
          }
        </td>

        <td>
          ${s.quantidade}
          ${escapar(s.unidade)}
        </td>

        <td>
          ${nomes[s.modalidade] || s.modalidade}
        </td>

        <td>
          <span class="tag ${s.urgencia}">
            ${nomes[s.urgencia] || s.urgencia}
          </span>
        </td>

        <td>
          <span class="status">
            ${escapar(s.status)}
          </span>
        </td>

        <td>
          <button
            class="btn pequeno"
            data-acao="editar"
            data-id="${s.id}">
            Editar
          </button>

          <button
            class="btn pequeno perigo"
            data-acao="excluir"
            data-id="${s.id}">
            Excluir
          </button>
        </td>
      </tr>
    `
    )
    .join("");
}

document
  .getElementById("corpo-solicitacoes")
  .addEventListener("click", async (e) => {
    const btn =
      e.target.closest("button[data-acao]");

    if (!btn) return;

    const sol = solicitacoes.find(
      (s) => String(s.id) === String(btn.dataset.id)
    );

    if (!sol) {
      console.error(
        "Solicitação não encontrada:",
        btn.dataset.id
      );
      return;
    }

    if (btn.dataset.acao === "editar") {
      iniciarEdicao(sol);
    }

    if (btn.dataset.acao === "excluir") {
      await excluir(sol);
    }
  });

function iniciarEdicao(s) {
  editandoId = s.id;

  campos.forEach((c) => {
    const campo = document.getElementById(c);

    if (campo) {
      campo.value = s[c] || "";
    }
  });

  document.getElementById(
    "nome-medicamento"
  ).textContent = s.medicamento;

  document.getElementById(
    "titulo-pagina"
  ).textContent = "Editar solicitação";

  document.getElementById(
    "btn-enviar"
  ).textContent = "Salvar alterações";

  ajustarFormulario();
  limparErros();

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

async function excluir(s) {
  if (
    !confirm(
      `Excluir a solicitação de "${s.medicamento}"?`
    )
  ) {
    return;
  }

  try {
    await api(`/solicitacoes/${s.id}`, {
      method: "DELETE"
    });

    await carregarSolicitacoes();

    mostrarAviso("Solicitação excluída.");
  } catch (erro) {
    console.error(erro);
    mostrarAviso(
      "Erro ao excluir a solicitação."
    );
  }
}
function limparErros() {
  campos.forEach((c) => (document.getElementById("erro-" + c).textContent = ""));
}
