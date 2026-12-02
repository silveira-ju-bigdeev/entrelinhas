
const conteudos = {

    sabedoria: [
        {
            titulo: "Uma palavra para hoje",
            frase: "Não tenha pressa. Flores também precisam de tempo para florescer.",
            referencia: "Reflexão diária"
        },
        {
            titulo: "Acredite no processo",
            frase: "Cada pequeno passo também é uma conquista.",
            referencia: "Reflexão diária"
        },
        {
            titulo: "Recomeçar",
            frase: "Todo amanhecer traz uma nova oportunidade.",
            referencia: "Reflexão diária"
        }
    ],

    biblia: [
        {
            titulo: "Confie em Deus",
            frase: "O Senhor é o meu pastor; nada me faltará.",
            referencia: "Salmos 23:1"
        },
        {
            titulo: "Tenha coragem",
            frase: "Não temas, porque eu sou contigo.",
            referencia: "Isaías 41:10"
        },
        {
            titulo: "A fé",
            frase: "Tudo posso naquele que me fortalece.",
            referencia: "Filipenses 4:13"
        }
    ],

    musica: [
        {
            titulo: "Música que inspira",
            frase: "Escolha uma canção que lembre você de continuar acreditando nos seus sonhos.",
            referencia: "Sua trilha sonora de hoje"
        },
        {
            titulo: "Uma pausa musical",
            frase: "Às vezes, uma música bonita diz aquilo que o coração não consegue explicar.",
            referencia: "Sua trilha sonora de hoje"
        },
        {
            titulo: "A trilha do dia",
            frase: "Que a música de hoje traga leveza e esperança para sua caminhada.",
            referencia: "Sua trilha sonora de hoje"
        }
    ]

};

let categoriaAtual = "sabedoria";
let conteudoAtual = null;


function obterIndiceDoDia() {

    const hoje = new Date();

    const inicioDoAno = new Date(
        hoje.getFullYear(), 0, 0
    );

    const diferenca = hoje - inicioDoAno;

    const dia = Math.floor(
        diferenca / (1000 * 60 * 60 * 24)
    );

    return dia;
}


function mostrarData() {

    const hoje = new Date();

    const dataFormatada = hoje.toLocaleDateString(
        "pt-BR",
        {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
        }
    );

    document.getElementById("data-atual").textContent =
        dataFormatada;
}


    

function mostrarCategoria(categoria) {
    console.log("Clique recebido:", categoria);

    categoriaAtual = categoria;

    const lista = conteudos[categoria];

    const indice = obterIndiceDoDia() % lista.length;

    conteudoAtual = lista[indice];

    document.getElementById("categoria").textContent =
        categoria.toUpperCase();

    document.getElementById("titulo").textContent =
        conteudoAtual.titulo;

    document.getElementById("frase").textContent =
        conteudoAtual.frase;

    document.getElementById("referencia").textContent =
        conteudoAtual.referencia;

    atualizarBotaoFavorito();

}

function obterFavoritos() {

    return JSON.parse(
        localStorage.getItem("entrelinhas-favoritos") || "[]"
    );

}

function alternarFavorito() {

    const favoritos = obterFavoritos();

    const identificador =
        categoriaAtual + "-" + conteudoAtual.titulo;

    const existe = favoritos.some(
        item => item.id === identificador
    );

    let atualizados;

    if (existe) {

        atualizados = favoritos.filter(
            item => item.id !== identificador
        );

    } else {

        atualizados = [
            ...favoritos,
            {
                id: identificador,
                frase: conteudoAtual.frase,
                referencia: conteudoAtual.referencia
            }
        ];

    }

    localStorage.setItem(
        "entrelinhas-favoritos",
        JSON.stringify(atualizados)
    );

    atualizarBotaoFavorito();

}

function atualizarBotaoFavorito() {

    const favoritos = obterFavoritos();

    const identificador =
        categoriaAtual + "-" + conteudoAtual.titulo;

    const existe = favoritos.some(
        item => item.id === identificador
    );

    document.getElementById("favorito").textContent =
        existe ? "♥ Favoritado" : "♡ Favoritar";

}

async function compartilharMensagem() {

    const texto =
        conteudoAtual.frase + "\n" +
        conteudoAtual.referencia +
        "\n\nEntrelinhas — Pequenas palavras, grandes significados.";

    if (navigator.share) {

        await navigator.share({
            title: "Entrelinhas",
            text: texto
        });

    } else {

        await navigator.clipboard.writeText(texto);

        alert("Mensagem copiada para compartilhar!");

    }

}

// Carrega a primeira mensagem

// Guarda a data em que a página foi carregada
let dataCarregada = new Date().toDateString();

// Carrega a primeira mensagem
mostrarCategoria("sabedoria");

// Mostra a data atual
mostrarData();

// Verifica se um novo dia começou
setInterval(function() {

    const hoje = new Date().toDateString();

    if (hoje !== dataCarregada) {

        dataCarregada = hoje;

        mostrarData();

        mostrarCategoria(categoriaAtual);

    }

}, 60000);

