import { TipoTransacao } from "./TipoTransacao.js";
import { Transacao } from "./Transacao.js";

let saldo: number = 3000;

const transacoesJson = localStorage.getItem("transacoes");

const transacoes: Transacao[] = transacoesJson 
    ? JSON.parse(transacoesJson, (key, value) => key === "data" ? new Date(value) : value)
    : [];



function debitar(valor: number): void {
    if (valor <= 0) {
        throw new Error("O valor a ser debitado deve ser maior que zero.");
    }
    if (valor > saldo) {
        throw new Error("Saldo insuficiente para realizar a transação.");
    }
    
    saldo -= valor;
}
function depositar(valor: number): void {
    if (valor <= 0) {
        throw new Error("O valor a ser depositado deve ser maior que zero.");
    }
    saldo += valor;
}
const Conta = {
    getSaldo() {
        return saldo;
    },

    getDataAcesso() {
        return new Date();
    },

    registrarTransacao(novaTransacao: Transacao) {
        if (novaTransacao.tipoTransacao == TipoTransacao.DEPOSITO) {
            depositar(novaTransacao.valor);
        } 
        else if (novaTransacao.tipoTransacao == TipoTransacao.TRANSFERENCIA || novaTransacao.tipoTransacao == TipoTransacao.PAGAMENTO_BOLETO) {
            debitar(novaTransacao.valor);
        } 
        else {
            throw new Error("Tipo de Transação é inválido.");
        }
        transacoes.push(novaTransacao);
        console.log("Transação registrada:", novaTransacao);
        localStorage.setItem("transacoes", JSON.stringify(transacoes));
    }
}

export default Conta;