export function formatarPreco(valor) {
    const numero = Number(valor || 0).toFixed(2);
    const [reais, centavos] = numero.split(".");

    return {
        reais: parseInt(reais).toLocaleString("pt-BR"),
        centavos
    };
}