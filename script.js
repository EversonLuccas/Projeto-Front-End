const NWhatsapp = "5581995957379"

const produtos = [
    {
        nome: "Dupla Amorzinho",
        categoria: "Presilha",
        imagem: "img/Dupla Amorzinho.jpeg",
    },
    {
        nome: "Laço Lia",
        categoria: "Faixa",
        imagem: "img/Laço Lia.jpeg",
    },
    {
        nome: "Laço Bia",
        categoria: "Ambos",
        imagem: "img/Laço Bia.jpeg",
    },
    {
        nome: "Laço Anna",
        categoria: "Ambos",
        imagem: "img/Laço Anna.jpeg",
    },
    {
        nome: "Mini Pompom",
        categoria: "Presilha",
        imagem: "img/Mini Pompom.jpeg",
    },
    {
        nome: "Laço Estela",
        categoria: "Ambos",
        imagem: "img/Laço Estela.jpeg",
    },
    {
        nome: "Laço Zoe",
        categoria: "Faixa",
        imagem: "img/Laço Zoe.jpeg",
    },
    {
        nome: "Laço Mulan",
        categoria: "Faixa",
        imagem: "img/Laço Mulan.jpeg",
    },
    {
        nome: "Laço Tina",
        categoria: "Ambos",
        imagem: "img/Laço Tina.jpeg",
    },
    {
        nome: "Dupla Serena",
        categoria: "Presilha",
        imagem: "img/Dupla Serena.jpeg"
    }
];

function exibirPordutos(listaExibicao) {
    const vitrine = document.getElementById("vitrine-produtos");
    vitrine.innerHTML = "";

    listaExibicao.forEach(produto => {
        const mensagem = encodeURIComponent ('Olá! Vim pelo site e gostaria de mais informações.');
        const linkWhatsapp = `https://wa.me/${NWhatsapp}?text=${mensagem}`;

        //HTML do cartão para colocar na pagina
        vitrine.innerHTML += `
            <div class="card">
                <img src = "${produto.imagem}" alt="${produto.nome}">
                <h3>${produto.nome}</h3>
                <p>categoria: ${produto.categoria}</p>
                <a href="${linkWhatsapp}" target=")_blank" class="btn-whatsapp">
                    Pedir no Whatsapp
                </a>
            </div>
        `;
            
    });
    
}
//acionar filtros
function filtrarProdutos(categoriaEscolhida) {
    if (categoriaEscolhida === "Todos") {
        exibirPordutos(produtos);
    } else {
        const filtrados=produtos.filter(item => item.categoria === categoriaEscolhida);
    }
}

//Inicialização do site mostrando todos os produtos
exibirPordutos(produtos);