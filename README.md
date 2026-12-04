# Catálogo de Serviços

Página web estática que exibe um catálogo de serviços de informática em cards, com imagem, nome, preço e botão de detalhes.

## Tecnologias

- HTML5
- CSS3 (Grid e layout responsivo)
- JavaScript puro (sem frameworks nem dependências)

## Estrutura

```
catalogo-servicos/
├── index.html      # Estrutura da página
├── style.css       # Estilos e layout
├── script.js       # Dados dos serviços e criação dos cards
├── imagens/        # Imagens dos serviços (.jpg)
└── .vscode/        # Configuração de depuração (launch.json)
```

## Como executar

Não há instalação nem build.

1. Clone o repositório:
   ```bash
   git clone https://github.com/Komoshi007/catalogo-servicos.git
   ```
2. Abra o `index.html` no navegador (duplo clique ou extensão Live Server do VS Code).

## Como funciona

- Os serviços ficam no array `servicos` em `script.js`. Cada item tem `nome`, `preco` e `imagem`.
- `criarCard(servico)` monta um card com `<article>`, imagem, título, preço e botão.
- `mostrarServicos()` insere os cards na `div` de listagem.
- O preço é formatado em reais (`pt-BR`, BRL) com `toLocaleString`.
- O botão "Ver detalhes" exibe um `alert` com o nome do serviço.

## Serviços cadastrados

| Serviço | Preço |
|---|---|
| Formatação de Computador | R$ 300,00 |
| Desinfecção de Vírus | R$ 450,00 |
| Assistência completa e consultoria (Mês) | R$ 1.250,00 |

## Como adicionar um serviço

1. Coloque a imagem em `imagens/`.
2. Adicione um objeto ao array `servicos` em `script.js`:
   ```js
   { nome: "Novo serviço", preco: 100, imagem: "imagens/novo.jpg" }
   ```

## Autor

[Komoshi007](https://github.com/Komoshi007)
</Content>
