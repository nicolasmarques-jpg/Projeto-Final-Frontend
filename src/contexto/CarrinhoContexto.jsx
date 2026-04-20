import { createContext, useContext, useState } from "react";

const CarrinhoContexto = createContext();

export function ProvedorCarrinho({ children }) {
    const [carrinho, setCarrinho] = useState([]);

    function adicionarAoCarrinho(produto) {
        setCarrinho(prev => {
            const existente = prev.find(p => p.id === produto.id);

            if (existente) {
                return prev.map(p =>
                    p.id === produto.id
                        ? { ...p, quantidade: p.quantidade + 1 }
                        : p
                );
            }

            return [...prev, { ...produto, quantidade: 1 }];
        });
    }

    function aumentarQuantidade(id) {
        setCarrinho(prev =>
            prev.map(p =>
                p.id === id
                    ? { ...p, quantidade: p.quantidade + 1 }
                    : p
            )
        );
    }

    function diminuirQuantidade(id) {
        setCarrinho(prev =>
            prev.map(p =>
                p.id === id && p.quantidade > 1
                    ? { ...p, quantidade: p.quantidade - 1 }
                    : p
            )
        );
    }

    function removerDoCarrinho(id) {
        setCarrinho(prev => prev.filter(p => p.id !== id));
    }

    function limparCarrinho() {
        setCarrinho([]);
    }

    function total() {
        return carrinho.reduce((acc, item) => acc + item.price * item.quantidade, 0);
    }

    function quantidadeTotal() {
        return carrinho.reduce((acc, item) => acc + item.quantidade, 0);
    }

    return (
        <CarrinhoContexto.Provider
            value={{
                carrinho,
                adicionarAoCarrinho,
                aumentarQuantidade,
                diminuirQuantidade,
                removerDoCarrinho,
                limparCarrinho,
                total,
                quantidadeTotal
            }}
        >
            {children}
        </CarrinhoContexto.Provider>
    );
}

export function usarCarrinho() {
    return useContext(CarrinhoContexto);
}