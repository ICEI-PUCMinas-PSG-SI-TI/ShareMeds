const formulario = document.getElementById("formBusca");
const campoNome = document.getElementById("nombre");
const campoValidade = document.getElementById("validade");
const resultado = document.getElementById("resultado");

let medicamentos = [];
let carregado = false;

function dataLocalISO(data) {
    return [
        data.getFullYear(),
        String(data.getMonth() + 1).padStart(2, "0"),
        String(data.getDate()).padStart(2, "0")
    ].join("-");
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

function obterDataMinima(meses) {
    const hoje = new Date();
    const dia = hoje.getDate();
    const limite = new Date(hoje.getFullYear(), hoje.getMonth(), 1);
    limite.setMonth(limite.getMonth() + meses);
    const ultimoDia = new Date(
        limite.getFullYear(),
        limite.getMonth() + 1,
        0
    ).getDate();
    limite.setDate(Math.min(dia, ultimoDia));
    return dataLocalISO(limite);
}

function solicitar(medicamento) {
    const params = new URLSearchParams({
        medicamento: medicamento.medicamento,
        hospital: medicamento.hospital,
        hospitalId: medicamento.hospitalId,
        unidade: medicamento.unidade
    });
    window.location.href = "solicitacao.html?" + params.toString();
}

function exibirMensagem(texto) {
    resultado.replaceChildren();
    const mensagem = document.createElement("p");
    mensagem.className = "sem-resultados";
    mensagem.textContent = texto;
    resultado.appendChild(mensagem);
}

function renderizarMedicamentos() {
    if (!carregado) return;

    const nomeBusca = campoNome.value.trim().toLocaleLowerCase("pt-BR");
    const textoValidade = campoValidade.value.trim();
    const mesesMinimos = textoValidade === "" ? null : Number(textoValidade);
    if (
        mesesMinimos !== null &&
        (!Number.isInteger(mesesMinimos) || mesesMinimos < 0)
    ) {
        exibirMensagem("Informe uma validade mínima em meses igual ou maior que zero.");
        return;
    }

    const validadeMinima = mesesMinimos === null
        ? dataLocalISO(new Date())
        : obterDataMinima(mesesMinimos);
    if (!validadeMinima || validadeMinima.length !== 10) {
        exibirMensagem("A validade mínima informada está fora do intervalo permitido.");
        return;
    }
    const encontrados = medicamentos
        .filter((medicamento) => {
            const nomeConfere = medicamento.medicamento
                .toLocaleLowerCase("pt-BR")
                .includes(nomeBusca);
            return nomeConfere &&
                medicamento.validade >= validadeMinima;
        })
        .sort((a, b) =>
            a.medicamento.localeCompare(b.medicamento, "pt-BR") ||
            a.validade.localeCompare(b.validade)
        );

    resultado.replaceChildren();
    if (encontrados.length === 0) {
        exibirMensagem("Nenhum medicamento disponível encontrado.");
        return;
    }

    encontrados.forEach((medicamento) => {
        const item = document.createElement("article");
        item.className = "resultado-item";

        const informacoes = document.createElement("div");
        const titulo = document.createElement("h2");
        titulo.textContent = medicamento.medicamento;

        const detalhes = document.createElement("p");
        detalhes.textContent =
            `${medicamento.hospital} · ${medicamento.quantidade} ${medicamento.unidade} · validade ${formatarData(medicamento.validade)}`;

        informacoes.append(titulo, detalhes);
        const botao = document.createElement("button");
        botao.type = "button";
        botao.className = "btn-solicitar";
        botao.textContent = "Solicitar";
        botao.addEventListener("click", () => solicitar(medicamento));

        item.append(informacoes, botao);
        resultado.appendChild(item);
    });
}

async function carregarMedicamentos() {
    try {
        const [estoque, hospitais] = await Promise.all([
            api("/estoque"),
            api("/hospitais")
        ]);
        const hospitalAtual = await obterHospitalLogado(hospitais);
        const hoje = dataLocalISO(new Date());

        medicamentos = estoque
            .filter((item) => {
                const mesmoHospital = item.hospitalId
                    ? String(item.hospitalId) === String(hospitalAtual.id)
                    : item.hospital === hospitalAtual.nome;
                return !mesmoHospital &&
                    Number.isFinite(Number(item.quantidade)) &&
                    Number.isInteger(Number(item.quantidade)) &&
                    Number(item.quantidade) > 0 &&
                    validadeValida(item.validade) &&
                    item.validade >= hoje;
            })
            .map((item) => {
                const hospital = item.hospitalId
                    ? hospitais.find(
                        (registro) =>
                            String(registro.id) === String(item.hospitalId)
                    )
                    : hospitais.find(
                        (registro) => registro.nome === item.hospital
                    );
                if (!hospital) return null;

                return {
                    medicamento: String(item.medicamento || ""),
                    hospital: hospital.nome,
                    hospitalId: String(hospital.id),
                    validade: item.validade,
                    quantidade: Number(item.quantidade),
                    unidade: String(item.unidade || "unidades")
                };
            })
            .filter((item) => item && item.medicamento);
        carregado = true;
        renderizarMedicamentos();
    } catch (erro) {
        console.error(erro);
        exibirMensagem("Não foi possível carregar o estoque disponível. Tente novamente mais tarde.");
    }
}

formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();
    renderizarMedicamentos();
});

campoNome.addEventListener("input", renderizarMedicamentos);
campoValidade.addEventListener("input", renderizarMedicamentos);
exibirMensagem("Carregando medicamentos disponíveis...");
carregarMedicamentos();
