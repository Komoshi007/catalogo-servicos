const servicos = [
    {
        nome: "Formatação de Computador",
        preco: 300,
        imagem: "imagens/formatar.jpg"
    },
    {
        nome: "Desinfecção de Vírus",
        preco: 450,
        imagem: "imagens/antivirus.jpg"
    },
    {
        nome: "Assistência completa e consultoria (Mês)",
        preco: 1250,
        imagem: "imagens/consultoria.jpg"
    }
];

// Cria um card reutilizável para cada serviço
function criarCard(servico) {
    const card = document.createElement("article");
    card.className = "card";

    const imagem = document.createElement("img");
    imagem.src = servico.imagem;
    imagem.alt = servico.nome;

    const nome = document.createElement("h3");
    nome.textContent = servico.nome;

    const preco = document.createElement("p");
    preco.className = "preco";
    preco.textContent = servico.preco.toLocaleString(
        "pt-BR",
        { style: "currency", currency: "BRL" }
    );

    const botao = document.createElement("button");
    botao.type = "button";
    botao.textContent = "Ver detalhes";

    botao.addEventListener("click", function () {
        alert("Serviço: " + servico.nome);
    });

    card.append(imagem, nome, preco, botao);
    return card;
}

// Exibe cada card no catálogo
function mostrarServicos() {
    const lista = document.getElementById(
        "lista-servicos"
    );

    servicos.forEach(function (servico) {
        const card = criarCard(servico);
        lista.appendChild(card);
    });
}

mostrarServicos();