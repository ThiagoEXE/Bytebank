import { FormatoData } from "../types/formatoData.js";
export function formatarMoeda(valor: number): string {
    return valor.toLocaleString("pt-BR", { currency: "BRL", style: "currency" });
}

export function formatarData(data: Date, formato: FormatoData = FormatoData.PADRAO): string {

    if (formato === FormatoData.DIA_SEMANA_DIA_MES_ANO) {

        return data.toLocaleDateString("pt-br", {
            weekday: "long",
            day: "2-digit",
            month: "2-digit",
            year: "numeric"
        })
    } else if (formato === FormatoData.DIA_MES) {
        return data.toLocaleDateString("pt-br", {
            day: "2-digit",
            month: "2-digit"
        })
    }

    return data.toLocaleDateString("pt-br");
}


function formatarInformacoes(valor: number, data: Date, formatoData: FormatoData): string {
    const dataFormatada = formatarData(data, formatoData);
    const valorFormatado = formatarMoeda(valor);
    return `${valorFormatado} - ${dataFormatada}`;
}

const resultado = formatarInformacoes(1500, new Date(), FormatoData.DIA_SEMANA_DIA_MES_ANO);
console.log(resultado);