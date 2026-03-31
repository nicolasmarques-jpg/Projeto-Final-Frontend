import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { usarCarrinho } from "../contexto/CarrinhoContexto";
import produtosExtras from "../dados/produtosExtras";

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

    if (!produto) return <p>Produto não encontrado</p>;

    return (
        <div className="detalhes-container">
            <img src={produto.image} width="200" />

            <div>
                <h1>{produto.title}</h1>
                <p>{produto.description || "Produto especial da loja"}</p>
                <h2>R${produto.price}</h2>
                <button onClick={() => adicionarAoCarrinho(produto)}>
                    Adicionar ao carrinho
                </button>
            </div>
        </div>
    );
}

export default Detalhes;