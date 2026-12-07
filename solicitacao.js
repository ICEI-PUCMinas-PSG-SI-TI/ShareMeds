// Tela: Nova Solicitação

const form = document.getElementById("form-solicitacao");

const campos = [
  "medicamento",
  "hospitalDestinoId",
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
let hospitalAtual = null;

const parametros = new URLSearchParams(location.search);

const medicamentoDaUrl = parametros.get("medicamento");
const hospitalDestinoIdDaUrl = parametros.get("hospitalId");
const hospitalDestinoDaUrl = parametros.get("hospital");
const unidadeDaUrl = parametros.get("unidade");
let hospitais = [];
let hospitalDestino = null;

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

function mesmoHospital(origem, destino) {
  if (!origem || !destino) return false;

  const mesmoId =
    origem.id != null &&
    destino.id != null &&
    String(origem.id) === String(destino.id);
  const nomeOrigem = String(origem.nome || "")
    .trim()
    .toLocaleLowerCase("pt-BR");
  const nomeDestino = String(destino.nome || "")
    .trim()
    .toLocaleLowerCase("pt-BR");

  return mesmoId || (nomeOrigem !== "" && nomeOrigem === nomeDestino);
}

async function carregarSolicitacoes() {
  try {
    const [listaHospitais, todasSolicitacoes] = await Promise.all([
      api("/hospitais"),
      api("/solicitacoes")
    ]);

    hospitais = listaHospitais;
    hospitalAtual = await obterHospitalLogado(hospitais);
    preencherHospitaisDestino();

    solicitacoes = todasSolicitacoes.filter((solicitacao) => {
      const pertenceAoHospital = solicitacao.hospitalId
        ? String(solicitacao.hospitalId) === String(hospitalAtual.id)
        : solicitacao.hospital === hospitalAtual.nome;

      return (
        pertenceAoHospital &&
        (!medicamentoDaUrl ||
          solicitacao.medicamento === medicamentoDaUrl)
      );
    });

    desenharTabela();
  } catch (erro) {
    console.error(erro);
    mostrarAviso(
      "Não foi possível carregar as solicitações."
    );
  }
}

function preencherHospitaisDestino() {
  const campoDestino = document.getElementById("hospitalDestinoId");
  campoDestino.replaceChildren(
    new Option("Selecione o hospital de destino", "")
  );

  const hospitaisDestino = hospitais.filter(
    (hospital) => !mesmoHospital(hospitalAtual, hospital)
  );
  hospitaisDestino.forEach((hospital) => {
    const opcao = new Option(hospital.nome, String(hospital.id));
    campoDestino.appendChild(opcao);
  });

  const destinoInicial = hospitalDestinoIdDaUrl
    ? hospitaisDestino.find(
        (hospital) =>
          String(hospital.id) === String(hospitalDestinoIdDaUrl)
      )
    : hospitaisDestino.find(
        (hospital) => hospital.nome === hospitalDestinoDaUrl
      );
  hospitalDestino = destinoInicial || null;
  campoDestino.value = destinoInicial ? String(destinoInicial.id) : "";
}

document
  .getElementById("hospitalDestinoId")
  .addEventListener("change", (evento) => {
    hospitalDestino =
      hospitais.find(
        (hospital) =>
          String(hospital.id) === String(evento.target.value)
      ) || null;
  });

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
          ${
            s.hospitalDestino
              ? `<small class="hosp">Destino: ${escapar(
                  s.hospitalDestino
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
  hospitalDestino = s.hospitalDestinoId
    ? hospitais.find(
      (hospital) =>
        String(hospital.id) === String(s.hospitalDestinoId)
    )
    : hospitais.find(
        (hospital) => hospital.nome === s.hospitalDestino
      );
  document.getElementById("hospitalDestinoId").value =
    hospitalDestino ? String(hospitalDestino.id) : "";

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

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  if (!hospitalAtual) {
    mostrarAviso("Não foi possível identificar o hospital do usuário.");
    return;
  }

  if (!hospitalDestino) {
    mostrarAviso("Selecione o hospital que receberá a solicitação.");
    return;
  }

  if (mesmoHospital(hospitalAtual, hospitalDestino)) {
    mostrarAviso(
      "O hospital de origem não pode ser igual ao hospital de destino."
    );
    return;
  }

  const dados = {
    medicamento: document.getElementById("medicamento").value,
    quantidade: document.getElementById("quantidade").value,
    unidade: document.getElementById("unidade").value,
    modalidade: document.getElementById("modalidade").value,
    urgencia: document.getElementById("urgencia").value,
    justificativa: document.getElementById("justificativa").value,
    hospitalId: hospitalAtual.id,
    hospital: hospitalAtual.nome,
    hospitalDestinoId: hospitalDestino.id,
    hospitalDestino: hospitalDestino.nome,
    data: new Date().toISOString().split("T")[0],
    status: "Em análise"
  };

  try {
    if (editandoId !== null) {
      await api(`/solicitacoes/${editandoId}`, {
        method: "PATCH",
        body: JSON.stringify(dados)
      });
      mostrarAviso("Solicitação atualizada com sucesso.");
    } else {
      await api("/solicitacoes", {
        method: "POST",
        body: JSON.stringify(dados)
      });
      mostrarAviso("Solicitação criada com sucesso.");
    }

    editandoId = null;
    document.getElementById("titulo-pagina").textContent =
      "Nova solicitação";
    document.getElementById("btn-enviar").textContent = "Enviar";
    form.reset();

    if (medicamentoDaUrl) {
      document.getElementById("medicamento").value = medicamentoDaUrl;
    }

    preencherHospitaisDestino();
    ajustarFormulario();
    await carregarSolicitacoes();
  } catch (erro) {
    console.error(erro);
    mostrarAviso("Erro ao salvar a solicitação.");
  }
});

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
