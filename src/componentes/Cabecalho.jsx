import { useState } from "react";
import { Link } from "react-router-dom";
import { usarCarrinho } from "../contexto/CarrinhoContexto";

function Cabecalho({ aoBuscar, definirCategoria }) {
    const [texto, setTexto] = useState("");
    const { quantidadeTotal } = usarCarrinho();

    function buscar() {
        aoBuscar(texto);
    }

    function selecionarCategoria(cat) {
        definirCategoria(cat);
    }

    function resetar() {
        definirCategoria("");
        aoBuscar("");
        setTexto("");
    }

    return (
        <header className="cabecalho">

            <div className="topo-cabecalho">
                <h1 className="logo">Minha Loja</h1>

                <div className="barra-pesquisa">
                    <input
                        type="text"
                        placeholder="Buscar produtos..."
                        value={texto}
                        onChange={(e) => {
                            setTexto(e.target.value);
                            if (e.target.value === "") aoBuscar("")
                        }}
                        onKeyDown={(e) => e.key === "Enter" && buscar()}
                    />
                    <button onClick={buscar}>
                        <i className="fa-solid fa-magnifying-glass"></i>
                    </button>
                </div>
            </div>

            <nav className="menu">
                <a href="/" onClick={resetar}>Início</a>
                <a href="/" onClick={resetar}>Produtos</a>

                <div className="dropdown">
                    <span>Categorias</span>
                    <ul className="dropdown-menu">
                        <li onClick={() => selecionarCategoria("electronics")}>Eletrônicos</li>
                        <li onClick={() => selecionarCategoria("jewelery")}>Joias</li>
                        <li onClick={() => selecionarCategoria("men's clothing")}>Masculino</li>
                        <li onClick={() => selecionarCategoria("women's clothing")}>Feminino</li>
                        <li onClick={() => selecionarCategoria("esportes")}>Esportes</li>
                    </ul>
                </div>

                <Link to="/carrinho" className="icone-carrinho">
                    <i className="fa-solid fa-cart-shopping"></i>

                    {quantidadeTotal() > 0 && (
                        <span className="contador-carrinho">
                            {quantidadeTotal()}
                        </span>
                    )}
                </Link>
            </nav>
        </header>
    );
}

export default Cabecalho;