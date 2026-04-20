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
                            if (e.target.value === "") aoBuscar("");
                        }}
                        onKeyDown={(e) => e.key === "Enter" && buscar()}
                    />
                    <button onClick={buscar}>
                        <i class="fa-solid fa-magnifying-glass"></i>
                    </button>
                </div>
            </div>

            <nav className="menu">
                <Link to="/" onClick={resetar}>Início</Link>
                <Link to="/" onClick={() => selecionarCategoria("electronics")}>Eletrônicos</Link>
                <Link to="/" onClick={() => selecionarCategoria("men's clothing")}>Masculino</Link>

                <div className="dropdown">
                    <span>Categoria</span>
                    <ul className="dropdown-menu">
                        <li onClick={() => selecionarCategoria("electronics")}>Eletrônicos</li>
                        <li onClick={() => selecionarCategoria("jewelery")}>Joias</li>
                        <li onClick={() => selecionarCategoria("men's clothing")}>Masculino</li>
                        <li onClick={() => selecionarCategoria("women's clothing")}>Feminino</li>
                        <li onClick={() => selecionarCategoria("esportes")}>Esportes</li>
                    </ul>
                </div>

                <Link to="/carrinho" className="icone-carrinho">
                    <i class="fa-solid fa-cart-arrow-down">{quantidadeTotal()}</i>
                </Link>
            </nav>
        </header>
    );
}

export default Cabecalho;