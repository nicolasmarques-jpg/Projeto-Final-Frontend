import { useEffect, useState } from "react";
import CartaoProduto from "../componentes/CartaoProduto";
import produtosExtras from "../dados/produtosExtras";

function Inicio({ busca, categoria }) {
    const [produtos, setProdutos] = useState([]);

    useEffect(() => {
        fetch("https://fakestoreapi.com/products")
            .then(res => res.json())
            .then(dados => {
                setProdutos([...dados, ...produtosExtras]);
            });
    }, []);

    const filtrados = produtos
        .filter(p => !categoria || p.category === categoria)
        .filter(p => p.title.toLowerCase().includes(busca.toLowerCase()));

    return (
        <div className="grade">
            {filtrados.map(p => (
                <CartaoProduto key={p.id} produto={p} />
            ))}
        </div>
    );
}

export default Inicio;