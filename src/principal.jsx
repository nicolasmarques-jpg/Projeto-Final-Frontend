import React from "react";
import ReactDOM from "react-dom/client";
import Aplicativo from "./Aplicativo";
import "./estilo.css";
import { ProvedorCarrinho } from "./contexto/CarrinhoContexto";

ReactDOM.createRoot(document.getElementById("root")).render(
    <ProvedorCarrinho>
        <Aplicativo />
    </ProvedorCarrinho>
);