// Variáveis principais
const MAX_TENTATIVAS = 10;
const MIN = 1;
const MAX = 100;

let numeroSecreto;
let tentativasRestam;
let jogoFinalizado = false;

// Elementos do DOM
const inputPalpite = document.getElementById("palpite");
const botaoChutar = document.getElementById("chute");
const mensagemDica = document.getElementById("dica");
const mensagemTentativas = document.getElementById("tentativas");

// Inicia o jogo quando a página carrega
function iniciarJogo() {
    numeroSecreto = Math.floor(Math.random() * MAX) + MIN;
    tentativasRestam = MAX_TENTATIVAS;
    jogoFinalizado = false;

    mensagemDica.textContent = "Faça seu primeiro palpite!";
    mensagemTentativas.textContent = `Tentativas restantes: ${tentativasRestam}`;
    
    inputPalpite.value = "";
    inputPalpite.focus();
    botaoChutar.disabled = false;
}

// Função que processa o chute
function fazerChute() {
    if (jogoFinalizado) return;

    let palpite = parseInt(inputPalpite.value);

    // Validação
    if (isNaN(palpite) || palpite < MIN || palpite > MAX) {
        mensagemDica.textContent = "Por favor, digite um número entre 1 e 100.";
        inputPalpite.focus();
        return;
    }

    tentativasRestam--;

    // Verifica acerto
    if (palpite === numeroSecreto) {
        mensagemDica.textContent = `🎉 Parabéns! Você acertou o número ${numeroSecreto}!`;
        finalizarJogo(true);
        return;
    }

    // Dicas
    if (palpite < numeroSecreto) {
        mensagemDica.textContent = `O número secreto é maior que ${palpite} ↑`;
    } else {
        mensagemDica.textContent = `O número secreto é menor que ${palpite} ↓`;
    }

    // Atualiza tentativas
    mensagemTentativas.textContent = `Tentativas restantes: ${tentativasRestam}`;

    // Verifica derrota
    if (tentativasRestam <= 0) {
        mensagemDica.textContent = `😔 Você perdeu! O número secreto era ${numeroSecreto}.`;
        finalizarJogo(false);
    }

    inputPalpite.value = "";
    inputPalpite.focus();
}

function finalizarJogo(vitoria) {
    jogoFinalizado = true;
    botaoChutar.disabled = true;
    inputPalpite.disabled = true;
}

// Event listeners
botaoChutar.addEventListener("click", fazerChute);

// Permite pressionar Enter no input
inputPalpite.addEventListener("keypress", (e) => {
    if (e.key === "Enter") fazerChute();
});

// Inicia o jogo automaticamente
window.addEventListener("load", iniciarJogo);




/* // Variaveis do jogo
const MAX_TENTATIVAS = 10;
const MIN = 1;
const MAX = 100;

let numeroSecreto;
let tentativasRestam;
let jogoFinalizado = false;

// Elementos 
const inputPalpite = document.getElementById("palpite");
const botaoChutar = document.getElementById("chute");
const botaoReiniciar = document.getElementById("reiniciar");
const mensagemDica = document.getElementById("dica");
const mensagemTentativas = document.getElementById("tentativas");

// Inicia jogo
function iniciarJogo() {
    numeroSecreto = Math.floor(Math.random() * MAX) + MIN;
    tentativasRestam = MAX_TENTATIVAS;
    jogoFinalizado = false;

    mensagemDica.textContent = "Faça seu primeiro palpite!";
    mensagemDica.classList.remove("vitoria", "derrota");
    mensagemTentativas.textContent = `Tentativas restantes: ${tentativasRestam}`;
    
    inputPalpite.value = "";
    inputPalpite.disabled = false;
    botaoChutar.disabled = false;
    botaoReiniciar.style.display = "none";
    
    inputPalpite.focus();
}

// Processa chute do user
function fazerChute() {
    if (jogoFinalizado) return;

    const palpite = parseInt(inputPalpite.value);

    if (isNaN(palpite) || palpite < MIN || palpite > MAX) {
        mensagemDica.textContent = "Opa! Digite um número entre 1 e 100.";
        inputPalpite.focus();
        return;
    }

    tentativasRestam--;

    if (palpite === numeroSecreto) {
        mensagemDica.textContent = "🎉 Parabéns! Você acertou! O número é ${numeroSecreto}!";
        mensagemDica.classList.add("vitoria");
        finalizarJogo(true);
        return;
    }

    if (palpite < numeroSecreto) {
        mensagemDica.textContent = 'O número secreto é maior que ${palpite} ↑';
    } else {
        mensagemDica.textContent = 'O número secreto é menor que ${palpite} ↓';
    }

    mensagemTentativas.textContent = 'Tentativas restantes: ${tentativasRestam}';

    if (tentativasRestam <= 0) {
        mensagemDica.textContent = " Game Over!! O número secreto era ${numeroSecreto}.";
        mensagemDica.classList.add("derrota");
        finalizarJogo(false);
    }

    inputPalpite.value = "";
    inputPalpite.focus();
}

function finalizarJogo(vitoria) {
    jogoFinalizado = true;
    inputPalpite.disabled = true;
    botaoChutar.disabled = true;
    botaoReiniciar.style.display = "inline-block";
}

// Event Listens
botaoChutar.addEventListener("click", fazerChute);

botaoReiniciar.addEventListener("click", iniciarJogo);

// Enter no input
inputPalpite.addEventListener("keypress", (e) => {
    if (e.key === "Enter") fazerChute();
});

// Inicia o jogo ao carregar a página
window.addEventListener("load", iniciarJogo);
 */