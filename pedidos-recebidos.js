const listaPedidos = document.getElementById("lista-pedidos");
const mensagemPedidos = document.getElementById("mensagem-pedidos");

let hospitais = [];
let pedidosRecebidos = [];
let hospitalAtual = null;
let aprovandoPedido = false;

window.addEventListener("load", carregarPedidosRecebidos);

async function carregarPedidosRecebidos() {
  try {
    const [listaHospitais, solicitacoes] = await Promise.all([
      api("/hospitais"),
      api("/solicitacoes")
    ]);

    hospitais = listaHospitais;
    hospitalAtual = await obterHospitalLogado(hospitais);
    pedidosRecebidos = solicitacoes.filter(
      (pedido) =>
        String(pedido.hospitalDestinoId) === String(hospitalAtual.id)
    );
    desenharPedidosRecebidos();
  } catch (erro) {
    console.error(erro);
    pedidosRecebidos = [];
    listaPedidos.innerHTML = "";
    mensagemPedidos.textContent =
      "Não foi possível carregar os pedidos recebidos deste hospital.";
    listaPedidos.appendChild(mensagemPedidos);
  }
}

function desenharPedidosRecebidos() {
  listaPedidos.innerHTML = "";

  if (pedidosRecebidos.length === 0) {
    mensagemPedidos.textContent = hospitalAtual
      ? "Nenhum pedido recebido por " + hospitalAtual.nome + "."
      : "Nenhum pedido recebido.";
    listaPedidos.appendChild(mensagemPedidos);
    return;
  }

  mensagemPedidos.textContent = "";
  pedidosRecebidos.forEach((pedido) => {
    const artigo = document.createElement("article");
    artigo.className = "pedido";

    const informacoes = document.createElement("div");
    informacoes.className = "informacoes";

    const medicamento = document.createElement("h2");
    medicamento.className = "medicamento";
    medicamento.textContent = pedido.medicamento;

    const detalhes = document.createElement("p");
    detalhes.className = "detalhes";
    const solicitante = hospitais.find(
      (hospital) => String(hospital.id) === String(pedido.hospitalId)
    );
    const data = pedido.data && /^\d{4}-\d{2}-\d{2}$/.test(pedido.data)
      ? formatarData(pedido.data)
      : pedido.data || "";
    detalhes.textContent =
      (solicitante ? solicitante.nome : pedido.hospital || "Hospital") +
      " - urgência " + (pedido.urgencia || "não informada") +
      " - " + pedido.quantidade + " " + (pedido.unidade || "") +
      (data ? " - " + data : "");

    informacoes.append(medicamento, detalhes);
    artigo.appendChild(informacoes);

    if (pedido.status === "Em análise") {
      const acoes = document.createElement("div");
      acoes.className = "acoes";
      acoes.append(
        criarBotaoResposta("Aceitar", "aceitar", pedido.id, "aceitar"),
        criarBotaoResposta("Recusar", "recusar", pedido.id, "recusar")
      );
      artigo.appendChild(acoes);
    } else {
      const status = document.createElement("p");
      status.className = "status-pedido";
      status.textContent =
        pedido.status === "Aceito" ? "Pedido aceito." : "Pedido recusado.";
      artigo.appendChild(status);
    }

    listaPedidos.appendChild(artigo);
  });
}

function criarBotaoResposta(texto, acao, id, classe) {
  const botao = document.createElement("button");
  botao.type = "button";
  botao.className = "btn " + classe;
  botao.dataset.acao = acao;
  botao.dataset.id = id;
  botao.textContent = texto;
  return botao;
}

function normalizarTexto(valor) {
  return String(valor || "").trim().toLocaleLowerCase("pt-BR");
}

function validadeValida(validade) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(validade || ""))) {
    return false;
  }

  const [ano, mes, dia] = validade.split("-").map(Number);
  const data = new Date(ano, mes - 1, dia);
  return data.getFullYear() === ano &&
    data.getMonth() === mes - 1 &&
    data.getDate() === dia;
}

function dataLocalISO(data) {
  return [
    data.getFullYear(),
    String(data.getMonth() + 1).padStart(2, "0"),
    String(data.getDate()).padStart(2, "0")
  ].join("-");
}

function obterSolicitante(pedido) {
  return pedido.hospitalId
    ? hospitais.find(
        (hospital) => String(hospital.id) === String(pedido.hospitalId)
      )
    : hospitais.find((hospital) => hospital.nome === pedido.hospital);
}

function pertenceAoHospital(item, hospital) {
  return item.hospitalId
    ? String(item.hospitalId) === String(hospital.id)
    : item.hospital === hospital.nome;
}

function planoTransferencia(pedido, estoque) {
  const solicitante = obterSolicitante(pedido);
  if (!solicitante) {
    throw new Error("Não foi possível identificar o hospital solicitante.");
  }

  if (
    String(solicitante.id) === String(hospitalAtual.id) ||
    normalizarTexto(solicitante.nome) === normalizarTexto(hospitalAtual.nome)
  ) {
    throw new Error(
      "O hospital de origem não pode ser igual ao hospital de destino."
    );
  }

  const quantidadeSolicitada = Number(pedido.quantidade);
  if (
    !Number.isInteger(quantidadeSolicitada) ||
    quantidadeSolicitada <= 0 ||
    !pedido.unidade
  ) {
    throw new Error("A quantidade ou unidade da solicitação é inválida.");
  }

  const hoje = dataLocalISO(new Date());
  const lotes = estoque
    .filter((item) => {
      return pertenceAoHospital(item, hospitalAtual) &&
        normalizarTexto(item.medicamento) ===
          normalizarTexto(pedido.medicamento) &&
        normalizarTexto(item.unidade) === normalizarTexto(pedido.unidade) &&
        Number.isInteger(Number(item.quantidade)) &&
        Number(item.quantidade) > 0 &&
        validadeValida(item.validade) &&
        item.validade >= hoje;
    })
    .sort((a, b) => a.validade.localeCompare(b.validade));

  const quantidadeDisponivel = lotes.reduce(
    (total, lote) => total + Number(lote.quantidade),
    0
  );
  if (quantidadeDisponivel < quantidadeSolicitada) {
    throw new Error(
      `Estoque insuficiente: disponível ${quantidadeDisponivel} ${pedido.unidade}, solicitado ${quantidadeSolicitada}.`
    );
  }

  let restante = quantidadeSolicitada;
  const alocacoes = [];
  for (const lote of lotes) {
    if (restante === 0) break;
    const quantidade = Math.min(Number(lote.quantidade), restante);
    alocacoes.push({ lote, quantidade });
    restante -= quantidade;
  }

  return { solicitante, alocacoes, estoque };
}

function criarAtualizacoesEstoque(plano) {
  const saidas = new Map();
  const entradas = new Map();
  const novosLotes = new Map();
  const estoqueExistenteDoSolicitante = plano.estoque.find((item) =>
    pertenceAoHospital(item, plano.solicitante) &&
    normalizarTexto(item.medicamento) ===
      normalizarTexto(plano.alocacoes[0].lote.medicamento) &&
    normalizarTexto(item.unidade) ===
      normalizarTexto(plano.alocacoes[0].lote.unidade)
  );
  const estoqueMinimo = estoqueExistenteDoSolicitante
    ? Number(estoqueExistenteDoSolicitante.estoqueMinimo)
    : 0;
  if (!Number.isInteger(estoqueMinimo) || estoqueMinimo < 0) {
    throw new Error("O estoque mínimo do hospital solicitante é inválido.");
  }

  plano.alocacoes.forEach(({ lote, quantidade }) => {
    if (lote.id == null) {
      throw new Error("Um lote do estoque não possui identificador.");
    }

    const saida = saidas.get(String(lote.id)) || {
      quantidadeOriginal: Number(lote.quantidade),
      quantidadeNova: Number(lote.quantidade)
    };
    saida.quantidadeNova -= quantidade;
    saidas.set(String(lote.id), saida);

    const loteDestino = plano.estoque.find((item) =>
      pertenceAoHospital(item, plano.solicitante) &&
      normalizarTexto(item.medicamento) ===
        normalizarTexto(lote.medicamento) &&
      normalizarTexto(item.unidade) === normalizarTexto(lote.unidade) &&
      item.validade === lote.validade
    );

    if (loteDestino) {
      if (
        loteDestino.id == null ||
        String(loteDestino.quantidade).trim() === "" ||
        !Number.isInteger(Number(loteDestino.quantidade)) ||
        Number(loteDestino.quantidade) < 0
      ) {
        throw new Error("O lote correspondente no estoque do solicitante é inválido.");
      }

      const entrada = entradas.get(String(loteDestino.id)) || {
        quantidadeOriginal: Number(loteDestino.quantidade),
        quantidadeNova: Number(loteDestino.quantidade)
      };
      entrada.quantidadeNova += quantidade;
      entradas.set(String(loteDestino.id), entrada);
      return;
    }

    const novoLote = novosLotes.get(lote.validade) || {
      medicamento: lote.medicamento,
      validade: lote.validade,
      quantidade: 0,
      unidade: lote.unidade,
      estoqueMinimo,
      hospitalId: plano.solicitante.id,
      hospital: plano.solicitante.nome
    };
    novoLote.quantidade += quantidade;
    novosLotes.set(lote.validade, novoLote);
  });

  return { saidas, entradas, novosLotes };
}

async function aprovarPedido(pedido) {
  if (pedido.status !== "Em análise") {
    throw new Error("Esta solicitação já foi processada.");
  }
  if (String(pedido.hospitalDestinoId) !== String(hospitalAtual.id)) {
    throw new Error("Esta solicitação não pertence ao hospital atual.");
  }

  const estoque = await api("/estoque");
  if (!Array.isArray(estoque)) {
    throw new Error("A resposta do estoque é inválida.");
  }

  const plano = planoTransferencia(pedido, estoque);
  const { saidas, entradas, novosLotes } = criarAtualizacoesEstoque(plano);
  const desfazer = [];

  try {
    for (const [id, atualizacao] of saidas) {
      await api("/estoque/" + encodeURIComponent(id), {
        method: "PATCH",
        body: JSON.stringify({ quantidade: atualizacao.quantidadeNova })
      });
      desfazer.push(() =>
        api("/estoque/" + encodeURIComponent(id), {
          method: "PATCH",
          body: JSON.stringify({
            quantidade: atualizacao.quantidadeOriginal
          })
        })
      );
    }

    for (const [id, atualizacao] of entradas) {
      await api("/estoque/" + encodeURIComponent(id), {
        method: "PATCH",
        body: JSON.stringify({ quantidade: atualizacao.quantidadeNova })
      });
      desfazer.push(() =>
        api("/estoque/" + encodeURIComponent(id), {
          method: "PATCH",
          body: JSON.stringify({
            quantidade: atualizacao.quantidadeOriginal
          })
        })
      );
    }

    for (const lote of novosLotes.values()) {
      const criado = await api("/estoque", {
        method: "POST",
        body: JSON.stringify(lote)
      });
      if (!criado || criado.id == null) {
        throw new Error("A API não confirmou a criação do lote recebido.");
      }
      desfazer.push(() =>
        api("/estoque/" + encodeURIComponent(criado.id), {
          method: "DELETE"
        })
      );
    }

    await api("/solicitacoes/" + encodeURIComponent(pedido.id), {
      method: "PATCH",
      body: JSON.stringify({ status: "Aceito" })
    });
  } catch (erro) {
    const falhasAoDesfazer = [];
    for (let indice = desfazer.length - 1; indice >= 0; indice -= 1) {
      try {
        await desfazer[indice]();
      } catch (erroReversao) {
        console.error(erroReversao);
        falhasAoDesfazer.push(erroReversao);
      }
    }

    if (falhasAoDesfazer.length > 0) {
      throw new Error(
        "A transferência falhou e não foi possível reverter todas as alterações no estoque. Verifique os saldos antes de tentar novamente."
      );
    }
    throw erro;
  }
}

listaPedidos.addEventListener("click", async (evento) => {
  if (aprovandoPedido) return;

  const botao = evento.target.closest("button[data-acao]");
  if (!botao) return;

  const pedido = pedidosRecebidos.find(
    (item) => String(item.id) === String(botao.dataset.id)
  );
  if (!pedido) return;

  const status = botao.dataset.acao === "aceitar" ? "Aceito" : "Recusada";
  const aprovacao = status === "Aceito";
  if (aprovacao) {
    aprovandoPedido = true;
    listaPedidos
      .querySelectorAll("button[data-acao]")
      .forEach((botaoAcao) => {
        botaoAcao.disabled = true;
      });
  } else {
    botao.disabled = true;
  }

  try {
    if (status === "Aceito") {
      await aprovarPedido(pedido);
    } else {
      await api("/solicitacoes/" + encodeURIComponent(pedido.id), {
        method: "PATCH",
        body: JSON.stringify({ status })
      });
    }
    mostrarAviso(
      status === "Aceito"
        ? "Pedido aceito e estoque transferido."
        : "Pedido recusado."
    );
    await carregarPedidosRecebidos();
  } catch (erro) {
    console.error(erro);
    mostrarAviso(
      erro instanceof Error
        ? erro.message
        : "Não foi possível atualizar o pedido."
    );
  } finally {
    if (aprovacao) {
      aprovandoPedido = false;
      listaPedidos
        .querySelectorAll("button[data-acao]")
        .forEach((botaoAcao) => {
          botaoAcao.disabled = false;
        });
    } else {
      botao.disabled = false;
    }
  }
});
