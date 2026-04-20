const BASE_URL = "https://fakestoreapi.com";

export async function buscarProdutos() {
    try {
        const res = await fetch(`${BASE_URL}/produtos`);
        return await res.json();
    } catch {
        return [];
    }
}

export async function buscarProdutoPorId(id) {
    try {
        const res = await fetch(`${BASE_URL}/produtos/${id}`);
        return await res.json();
    } catch {
        return null;
    }
}