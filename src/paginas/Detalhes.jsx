import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { usarCarrinho } from "../contexto/CarrinhoContexto";
import produtosExtras from "../dados/produtosExtras";
import { formatarPreco } from "../utils/formatarPreco";

function Detalhes() {
    const { id } = useParams();
    const [produto, setProduto] = useState(null);
    const { adicionarAoCarrinho } = usarCarrinho();

    useEffect(() => {
        fetch(`https://fakestoreapi.com/products/${id}`)
            .then(res => res.json())
            .then(dados => {
                if (dados && dados.id) {
                    setProduto(dados);
                } else {
                    const extra = produtosExtras.find(p => p.id === Number(id));
                    setProduto(extra);
                }
            })
            .catch(() => {
                const extra = produtosExtras.find(p => p.id === Number(id));
                setProduto(extra);
            });
    }, [id]);

    if (!produto) {
        return <p style={{ padding: "20px" }}>Carregando...</p>
    }

    const preco = formatarPreco(produto.price);

    return (
        <div className="detalhes-container">
            <img src={produto.image} alt={produto.title} />

            <div className="detalhes-info">
                <h1>{produto.title}</h1>

                <p className="descricao">
                    {produto.description || "Produto especial da loja"}
                </p>

                <p className="preco">
                    <span className="simbolo">R$</span>
                    <span className="reais">{preco.reais}</span>
                    <span className="centavos">,{preco.centavos}</span>
                </p>

                <button onClick={() => adicionarAoCarrinho(produto)}>
                    Adicionar ao carrinho
                </button>
            </div>
        </div>
    );
}

export default Detalhes;