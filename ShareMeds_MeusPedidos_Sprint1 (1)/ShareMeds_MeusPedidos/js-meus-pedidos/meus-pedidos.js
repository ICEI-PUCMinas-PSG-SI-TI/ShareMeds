// ShareMeds - Meus pedidos (Apresentação de Informações)
const CLASSES = { "Em análise": "st-analise", "Aceito": "st-aceito", "Recusada": "st-recusada" };

const elLista = document.getElementById("lista");
const elMensagem = document.getElementById("mensagem");

// Busca os pedidos no JSONServer (API REST) e monta os cartões via DOM
async function carregarPedidos() {
  try {
    const [hospitais, pedidos] = await Promise.all([
      api("/hospitais"),
      api("/solicitacoes")
    ]);
    const hospitalAtual = await obterHospitalLogado(hospitais);
    const pedidosDoHospital = pedidos.filter((pedido) => {
      if (pedido.hospitalId) {
        return String(pedido.hospitalId) === String(hospitalAtual.id);
      }
      return pedido.hospital === hospitalAtual.nome;
    });
    elMensagem.textContent = "";
    renderizar(pedidosDoHospital, hospitais);
  } catch (erro) {
    elLista.innerHTML = "";
    elMensagem.textContent = "Não foi possível carregar os pedidos deste hospital. Entre no sistema e verifique a conexão com o JSONServer.";
    console.error(erro);
  }
}

function renderizar(pedidos, hospitais) {
  elLista.innerHTML = "";
  if (pedidos.length === 0) {
    elMensagem.style.color = "#555";
    elMensagem.textContent = "Nenhum pedido deste hospital.";
    return;
  }
  pedidos.forEach(function (p) {
    const card = document.createElement("article");
    card.className = "card";
    const info = document.createElement("div");
    const titulo = document.createElement("h2");
    titulo.textContent = p.medicamento;
    const sub = document.createElement("p");
    const hospitalId = p.hospitalDestinoId || p.hospitalId;
    const hospital = hospitais.find(
      (item) => String(item.id) === String(hospitalId)
    );
    sub.textContent = hospital
      ? "Destino: " + hospital.nome
      : p.hospital;
    info.append(titulo, sub);
    const status = document.createElement("span");
    status.className = "status " + (CLASSES[p.status] || "");
    status.textContent = p.status;
    card.append(info, status);
    elLista.appendChild(card);
  });
}

// ---- Eventos ----
document.addEventListener("DOMContentLoaded", carregarPedidos);   // 1) carga da página
// O botão "← Início" ainda não tem função: será ligado à tela inicial (cadastro) na Sprint 3.
setInterval(carregarPedidos, 30000);                              // 2) timer: atualiza a cada 30 s
document.getElementById("btnVoltar").addEventListener("click", function () {
  window.location.href = "/menu.html"; // Redireciona para a tela inicial
});