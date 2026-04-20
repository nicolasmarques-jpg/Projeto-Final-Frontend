import useCarrinho from "../hooks/useCarrinho";
import { formatarPreco } from "../utils/formatarPreco";

function Carrinho() {
    const { carrinho, removerDoCarrinho, aumentarQuantidade, diminuirQuantidade, total, limparCarrinho } = useCarrinho();

    const precoTotal = formatarPreco(total());

    return (
        <div className="carrinho-container">
            {carrinho.length === 0 ? (
                <p>Seu carrinho está vazio.</p>
            ) : (
                <>
                    {carrinho.map(item => {
                        const preco = formatarPreco(item.price);

                        return (
                            <div key={item.id} className="item-carrinho">
                                <img src={item.image} width="80" />

                                <div className="item-info">
                                    <p className="item-titulo">{item.title}</p>

                                    <div className="controle-quantidade">
                                        <button
                                            onClick={() => diminuirQuantidade(item.id)}
                                        >
                                            -
                                        </button>

                                        <span>{item.quantidade}</span>

                                        <button
                                            onClick={() => aumentarQuantidade(item.id)}
                                        >
                                            +
                                        </button>
                                    </div>

                                    <p className="preco">
                                        <span className="simbolo">R$</span>
                                        <span className="reais">{preco.reais}</span>
                                        <span className="centavos">,{preco.centavos}</span>
                                    </p>

                                    <button onClick={() => removerDoCarrinho(item.id)}>
                                        Remover
                                    </button>
                                </div>
                            </div>
                        );
                    })}

                    <div className="resumo-carrinho">
                        <h2>
                            Total:
                            <span className="preco total-preco">
                                <span className="simbolo">R$</span>
                                <span className="reais">{precoTotal.reais}</span>
                                <span className="centavos">,{precoTotal.centavos}</span>
                            </span>
                        </h2>

                        <button className="btn-limpa" onClick={limparCarrinho}>
                            Limpar carrinho
                        </button>
                    </div>
                </>
            )}
        </div>
    );
}

export default Carrinho;