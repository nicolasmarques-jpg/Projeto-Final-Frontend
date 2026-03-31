import { usarCarrinho } from "../contexto/CarrinhoContexto";
import { useEffect, useState } from "react";

function Carrinho() {
    const { carrinho, removerDoCarrinho, limparCarrinho, total } = usarCarrinho();
    const [carregando, setCarregando] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setCarregando(false);
        }, 800);
        return () => clearTimeout(timer);
    }, []);

    if (carregando) {
        return (
            <div className="loading-container">
                <i className="fa-solid fa-spinner fa-spin"></i>
                <p>Carregando carrinho...</p>
            </div>
        );
    }

    if (carrinho.length === 0) {
        return <p style={{ padding: "20px" }}>Carrinho vazio</p>
    }

    return (
        <div className="carrinho-container">
            <h2>Seu Carrinho</h2>

            {carrinho.map(item => (
                <div key={item.id} className="item-carrinho">
                    <div className="item-pesquisa">
                        <img src={item.image} alt={item.title} />
                    </div>

                    <div className="item-info">
                        <p className="item-titulo">{item.title}</p>
                        <p>Qtd: {item.quantidade}</p>
                        <p>R${item.price}</p>
                        <button onClick={() => removerDoCarrinho(item.id)}>
                            Remover
                        </button>
                    </div>
                </div>
            ))}

            <h3>Total: R${total().toFixed(2)}</h3>
            <button onClick={limparCarrinho}>
                Limpar Carrinho
            </button>
        </div>
    );
}

export default Carrinho;