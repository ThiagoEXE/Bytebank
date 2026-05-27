import Conta from "../types/Conta.js";
import { FormatoData } from "../types/formatoData.js";
import { GrupoTransacao } from "../types/GrupoTransacao.js";
import { TipoTransacao } from "../types/TipoTransacao.js";
import { formatarData, formatarMoeda } from "../utils/formatters.js";


const elementoRegistroTransacoesExtrato = document.querySelector(".extrato .registro-transacoes") as HTMLElement;
const elementoResumoDepositos = document.querySelector(".resumo-depositos .valor") as HTMLElement;
const elementoResumoTransferencias = document.querySelector(".resumo-transferencias .valor") as HTMLElement;
const elementoResumoPagamentos = document.querySelector(".resumo-pagamentos .valor") as HTMLElement;

rendereizarExtrato();
function rendereizarExtrato(): void {
    const gruposTransacoes: GrupoTransacao[] = Conta.getGruposTransacoes();
    elementoRegistroTransacoesExtrato.innerHTML = ""; //limpa o elemento para reconstruir a estrutura html
    let htmlRegistroTransacoes: string = "";
    type ResumoTransacoes = {
        totalDepositos: number;
        totalTransferencias: number;
        totalPagamentosBoleto: number;
    }
    for (let grupoTransacao of gruposTransacoes) {

        let htmlTransacaoItem: string = "";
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
        `
    }

    if (htmlRegistroTransacoes === "") {
        htmlRegistroTransacoes = "<div>Não há transações registradas.</div>";
    }


    elementoRegistroTransacoesExtrato.innerHTML = htmlRegistroTransacoes;

    const resumoTransacoes: ResumoTransacoes = Conta.agruparTransacoes();
    elementoResumoDepositos.innerHTML = formatarMoeda(resumoTransacoes.totalDepositos);
    elementoResumoTransferencias.innerHTML = formatarMoeda(resumoTransacoes.totalTransferencias);
    elementoResumoPagamentos.innerHTML = formatarMoeda(resumoTransacoes.totalPagamentosBoleto);
}


const ExtratoComponent = {
    atualizar(): void {
        rendereizarExtrato();
    }
}

export default ExtratoComponent;