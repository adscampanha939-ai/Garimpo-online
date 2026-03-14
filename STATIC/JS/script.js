//===============================
// CARREGAR PRODUTOS DO SERVIDOR
//===============================

async function carregarProdutos() {

    try {

        const resposta = await fetch("/api/produtos");

        const produtos = await resposta.json();

        mostrarProdutos(produtos);

    } catch (erros) {

        console.error("Erro ao carregar produtos:", erro);
    }
    
}

//==========================
//MOSTRAR PRODUTOS NA TELA
//==========================

function mostrarProdutos(listaProdutos) {
    const grade= document.getElementById("grade-produtos");

    grade.innerHTML = "";

    listaProdutos.forEach(produto => {

        const card= document.createElement("div");

        card.classList.add("produto");

        card.innerHTML =`
        <h3>${produto.nome}</h3>
        <p>Preço: R$ ${produto.preco}</p>
        <p>Promoção: R$ ${produto.desconto}</p>
    `;

grade.appendChild(card);

});

}

//==============================
//INICIAR QUANDO A PÁGINA ABRIR
//==============================

document.addEventListener("DOMContentLoaded", function () {
    carregarProdutos();

});

//============================
//VARIÁVEL GLOBAL DE PRODUTOS
//============================

let produtosCarregados =[];

//==============================
//CARREGAR PRODUTOS DO SERVIDOR
//==============================

async function carregarProdutos() {

    try {

        const reposta = await fetch("/api/produtos");

        const produtos = await reposta.json();

        produtosCarregados= produtos;

        mostrarProdutos(produtos);

    } catch (erro) {

        console.error("Erro ao carregar produtos:", erro);

    }
    
}

//==========================
//MOSTRAR PRODUTOS NA TELA
//==========================

function mostrarProdutos(listraProdutos) {

    const grade = document.getElementById("div");
    
    card.classList.add("produto");

    card.innerHTML = `
    <img src="${produto.imagem}" class="produto-img">

    <h3>${produto.nome}</h3>

    <p class="preco-antigo">R$ ${produto.preco}</p>

    <p class="preco-promocao">R$ ${produto.desconto}</p>

    <a href="${produto.link}" target="_blank" class="botao-oferta">
        Ver Oferta
    </a>
`;
    grade.appendChild(card);
    
};


//=================
//BUSCAR PRODUTOS
//=================

function buscarProdutos() {

    const texto = document
    .getElementById("campo-busca")
    .value
    .tolowerCase();

    const filtrados = produtosCarregados.filter(produto =>
        produto.nome.tolowerCase().includer(text)
    );

    mostrarProdutos(filtrados);

}

//============================
//INICIAR QUANDO PÁGINA ABRIR 
//============================

document.addEventListener("DOMContentLoaded", function () {

    carregarProdutos();

    const campoBusca = this.document.getElementById("campo-busca");

    campoBusca.addEventListener("input", buscarProdutos);

});