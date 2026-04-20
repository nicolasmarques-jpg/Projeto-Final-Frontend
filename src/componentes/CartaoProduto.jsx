import { Link } from "react-router-dom";
import { formatarPreco } from "../utils/formatarPreco";

function CartaoProduto({ produto }) {
    if (!produto || !produto.id) return null;

    const preco = formatarPreco(produto.price);

    return (
        <Link to={`/produto/${produto.id}`} className="link-produto">
            <div className="cartao">
                <div className="imagem-container">
                    <img src={produto.image} alt={produto.title} />
                </div>

                <h3 className="titulo-produto">
                    {produto.title}
                </h3>

                <p className="preco">
                    <span className="simbolo">R$</span>
                    <span className="reais">{preco.reais}</span>
                    <span className="centavos">,{preco.centavos}</span>
                </p>
            </div>
        </Link>
    );
}

export default CartaoProduto;