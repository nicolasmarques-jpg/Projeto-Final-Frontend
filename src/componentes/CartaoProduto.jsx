import { Link } from "react-router-dom";

function CartaoProduto({ produto }) {
    if (!produto || !produto.id) return null;

    function formatarPreco(valor) {
        const [reais, centavos] = Number(valor).toFixed(2).split(".");
        return { reais, centavos };
    }

    const preco = formatarPreco(produto.price);

    const conteudo = (
        <div className="cartao">
            <div className="imagem-container">
                <img src={produto.image} alt={produto.title} />
            </div>

            <h3 className="titulo-produto">{produto.title}</h3>

            <p className="preco">
                <span className="simbolo">R$</span>
                <span className="reais">
                    {parseInt(preco.reais).toLocaleString("pt-BR")}
                </span>
                <span className="centavos">,{preco.centavos}</span>
            </p>
        </div>
    );

    if (produto.link) {
        return (
            <a
                href={produto.link}
                target="_blank"
                rel="noopener noreferrer"
                style={{ textDecoration: "none", color: "inherit" }}
            >
                {conteudo}
            </a>
        );
    }

    return (
        <Link
            to={`/produto/${produto.id}`}
            style={{ textDecoration: "none", color: "inherit" }}
        >
            {conteudo}
        </Link>
    );
}

export default CartaoProduto;