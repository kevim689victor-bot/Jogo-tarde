let numeroSecreto = gerarNumero();
let tentativas = 0;

function gerarNumero() {
    return Math.floor(Math.random() * 10) + 1;
}

function verificar() {
    let input = document.getElementById("inputNumero");
    let palpite = Number(input.value);
    let mensagem = document.getElementById("mensagem");
    let tentativasTexto = document.getElementById("tentativas");

    // validação básica
    if (!palpite || palpite < 1 || palpite > 10) {
        mensagem.innerText = "Digite um número válido de 1 a 10!";
        mensagem.style.color = "orange";
        return;
    }

    tentativas++;

    if (palpite === numeroSecreto) {
        mensagem.innerText = `🎉 Você acertou em ${tentativas} tentativas!`;
        mensagem.style.color = "lightgreen";

        numeroSecreto = gerarNumero();
        tentativas = 0;

    } else if (palpite < numeroSecreto) {
        mensagem.innerText = "📉 Tente um número maior";
        mensagem.style.color = "#ffd166";

    } else {
        mensagem.innerText = "📈 Tente um número menor";
        mensagem.style.color = "#ffd166";
    }

    tentativasTexto.innerText = `Tentativas: ${tentativas}`;

    // limpa o input
    input.value = "";
    input.focus();
}

function reiniciar() {
    numeroSecreto = gerarNumero();
    tentativas = 0;

    document.getElementById("mensagem").innerText = "Jogo reiniciado!";
    document.getElementById("mensagem").style.color = "white";
    document.getElementById("tentativas").innerText = "";
}