let vitorias = 0;
let derrotas = 0;
let empates = 0;

function jogar(escolhaJogador) {

    const opcoes = ["pedra", "papel", "tesoura"];

    const numero = Math.floor(Math.random() * 3);

    const escolhaComputador = opcoes[numero];

    let resultado = "";

    if (escolhaJogador === escolhaComputador) {

        resultado = "Empate! 🤝";

        empates++;

    } else if (

        (escolhaJogador === "pedra" && escolhaComputador === "tesoura") ||

        (escolhaJogador === "papel" && escolhaComputador === "pedra") ||

        (escolhaJogador === "tesoura" && escolhaComputador === "papel")

    ) {

        resultado = "Você ganhou! 🎉";

        vitorias++;

    } else {

        resultado = "Você perdeu! 😢";

        derrotas++;

    }

    document.getElementById("resultado").innerText =
        "Você escolheu: " + escolhaJogador +
        " | Computador escolheu: " + escolhaComputador +
        " | " + resultado;

    atualizarPlacar();
}

/* ATUALIZAR PLACAR */

function atualizarPlacar() {

    document.getElementById("vitorias").innerText = vitorias;

    document.getElementById("derrotas").innerText = derrotas;

    document.getElementById("empates").innerText = empates;

}

/* REINICIAR JOGO */

function reiniciarJogo() {

    vitorias = 0;

    derrotas = 0;

    empates = 0;

    atualizarPlacar();

    document.getElementById("resultado").innerText = "";

}