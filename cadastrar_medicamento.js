const formulario = document.getElementById("CadastrarMedicamento");
const botaoSalvar = formulario.querySelector('button[type="submit"]');
const mensagem = document.getElementById("mensagem-cadastro");
let hospitalAtual = null;

window.addEventListener("load", carregarHospital);

async function carregarHospital() {
  const hoje = new Date();
  const dataMinima = [
    hoje.getFullYear(),
    String(hoje.getMonth() + 1).padStart(2, "0"),
    String(hoje.getDate()).padStart(2, "0"),
  ].join("-");
  document.getElementById("validade").min = dataMinima;

  try {
    hospitalAtual = await obterHospitalLogado();
    document.getElementById("hospital-logado").textContent =
      hospitalAtual.nome;
    botaoSalvar.disabled = false;
  } catch (erro) {
    console.error(erro);
    mensagem.textContent =
      "Não foi possível identificar o hospital da sessão. Entre novamente.";
  }
}

formulario.addEventListener("submit", async (evento) => {
  evento.preventDefault();
  if (!hospitalAtual) {
    mensagem.textContent =
      "Não foi possível identificar o hospital da sessão. Entre novamente.";
    return;
  }

  const textoQuantidade = document.getElementById("quantidade").value;
  const textoEstoqueMinimo = document.getElementById("estoque_minimo").value;
  const quantidade = Number(textoQuantidade);
  const estoqueMinimo = Number(
    textoEstoqueMinimo
  );
  const medicamento = document.getElementById("nombre").value.trim();
  const validade = document.getElementById("validade").value;
  const unidade = document.getElementById("unidades").value;
  const hoje = new Date();
  const dataHoje = [
    hoje.getFullYear(),
    String(hoje.getMonth() + 1).padStart(2, "0"),
    String(hoje.getDate()).padStart(2, "0"),
  ].join("-");
  if (
    !medicamento ||
    !validade ||
    validade < dataHoje ||
    !unidade ||
    textoQuantidade === "" ||
    !Number.isInteger(quantidade) ||
    quantidade < 0 ||
    textoEstoqueMinimo === "" ||
    !Number.isInteger(estoqueMinimo) ||
    estoqueMinimo < 0
  ) {
    mensagem.textContent =
      "Informe o medicamento, uma validade a partir de hoje, a unidade e quantidades inteiras iguais ou maiores que zero.";
    return;
  }

  botaoSalvar.disabled = true;
  mensagem.textContent = "Salvando medicamento...";
  try {
    await api("/estoque", {
      method: "POST",
      body: JSON.stringify({
        medicamento,
        validade,
        quantidade,
        unidade,
        estoqueMinimo,
        hospitalId: hospitalAtual.id,
        hospital: hospitalAtual.nome,
      }),
    });
    formulario.reset();
    mensagem.textContent =
      "Medicamento cadastrado no estoque de " + hospitalAtual.nome + ".";
  } catch (erro) {
    console.error(erro);
    mensagem.textContent =
      "Não foi possível cadastrar o medicamento. Tente novamente.";
  } finally {
    botaoSalvar.disabled = false;
  }
});