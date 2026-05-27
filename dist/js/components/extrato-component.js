import Conta from "../types/Conta.js";
import { FormatoData } from "../types/formatoData.js";
import { formatarData, formatarMoeda } from "../utils/formatters.js";
const elementoRegistroTransacoesExtrato = document.querySelector(".extrato .registro-transacoes");
const elementoResumoDepositos = document.querySelector(".resumo-depositos .valor");
const elementoResumoTransferencias = document.querySelector(".resumo-transferencias .valor");
const elementoResumoPagamentos = document.querySelector(".resumo-pagamentos .valor");
rendereizarExtrato();
function rendereizarExtrato() {
    const gruposTransacoes = Conta.getGruposTransacoes();
    elementoRegistroTransacoesExtrato.innerHTML = ""; //limpa o elemento para reconstruir a estrutura html
    let htmlRegistroTransacoes = "";
    for (let grupoTransacao of gruposTransacoes) {
        let htmlTransacaoItem = "";
        for (let transacao of grupoTransacao.transacoes) {
            htmlTransacaoItem += `
            <div class="transacao-item">
                <div class="transacao-info">
                    <span class="tipo">${transacao.tipoTransacao}</span>
                    <strong class="valor">${formatarMoeda(transacao.valor)}</strong>
                </div>
                <time class="data">${formatarData(transacao.data, FormatoData.DIA_MES)}</time>
            </div>
            `;
        }
        htmlRegistroTransacoes += `
            <div class="transacoes-group">
                <strong class="mes-group">${grupoTransacao.label}</strong>
                ${htmlTransacaoItem}
            </div>
        `;
    }
    if (htmlRegistroTransacoes === "") {
        htmlRegistroTransacoes = "<div>Não há transações registradas.</div>";
    }
    elementoRegistroTransacoesExtrato.innerHTML = htmlRegistroTransacoes;
    const resumoTransacoes = Conta.agruparTransacoes();
    elementoResumoDepositos.innerHTML = formatarMoeda(resumoTransacoes.totalDepositos);
    elementoResumoTransferencias.innerHTML = formatarMoeda(resumoTransacoes.totalTransferencias);
    elementoResumoPagamentos.innerHTML = formatarMoeda(resumoTransacoes.totalPagamentosBoleto);
}
const ExtratoComponent = {
    atualizar() {
        rendereizarExtrato();
    }
};
export default ExtratoComponent;
