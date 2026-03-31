import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";
import Inicio from "./paginas/Inicio";
import Detalhes from "./paginas/Detalhes";
import Cabecalho from "./componentes/Cabecalho";
import Carrinho from "./componentes/Carrinho";

function Aplicativo() {
    const [categoria, setCategoria] = useState("");
    const [busca, setBusca] = useState("");

    return (
        <BrowserRouter>
            <Cabecalho
                aoBuscar={setBusca}
                definirCategoria={setCategoria}
            />
            <Routes>
                <Route
                    path="/"
                    element={<Inicio busca={busca} categoria={categoria} />}
                />
                <Route
                    path="/produto/:id"
                    element={<Detalhes />}
                />
                <Route
                    path="/carrinho"
                    element={<Carrinho />}
                />
            </Routes>
        </BrowserRouter>
    );
}

export default Aplicativo;