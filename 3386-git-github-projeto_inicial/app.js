let listaDeNumerosSorteados = [];
let numeroLimite = 10;
let numeroSecreto = gerarNumeroAleatorio();
let tentativas = 1;

function exibirTextoNaTela(tag, texto){
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
    if ("speechSynthesis" in window) {
        let utterance =  new SpeechSynthesisUtterance(texto);
        utterance.lang = "pt-BR";
        utterance.rate = 1.2;
        window.speechSynthesis.speak(utterance);
    } else {
        console.error("Seu navegador não suporta a API de síntese de fala.");
    }    
}

function exibirMensagemInicial(){
    exibirTextoNaTela("h1","Jogo do número secreto");
    exibirTextoNaTela("p", "Escolha um número de 1 a 10. ");
}

exibirMensagemInicial();

function verificarChute(){
    let chute= document.querySelector("input").value;
   
    if(chute == numeroSecreto){
        exibirTextoNaTela("h1", "Parabéns! Você venceu!");

        let palavraTentativa = tentativas > 1 ? " tentativas." : " tentativa.";
        let mensagemTentativas =  `Você acertou com ${tentativas} ${palavraTentativa} \nO número secreto era ${numeroSecreto}.`;

        exibirTextoNaTela("p", mensagemTentativas);

        document.getElementById("reiniciar").removeAttribute("disabled");

    } else if(chute < 1 || chute > 10) {
        exibirTextoNaTela("p", "Por favor, escolha um número entre 1 e 10.");
    } else {
        if(chute > numeroSecreto) {
            exibirTextoNaTela("P", "Você errou! O número secreto é menor que  " + chute + ".");
        } else{
            exibirTextoNaTela("P", "Você errou! O número secreto é maior que  " + chute + ".");
        }
        tentativas++;
        limparCampo();
    }
}

function gerarNumeroAleatorio() {
    let numeroEscolhido = parseInt(Math.random() * numeroLimite + 1);
    let quantidadeDeElementosNaLista = listaDeNumerosSorteados.length;

    if(quantidadeDeElementosNaLista >= numeroLimite) {
        listaDeNumerosSorteados = [];
    }

    if(listaDeNumerosSorteados.includes(numeroEscolhido)) {
        return gerarNumeroAleatorio();
    } else {
        listaDeNumerosSorteados.push(numeroEscolhido);
        console.log(listaDeNumerosSorteados);
        return numeroEscolhido;
    }
}

function limparCampo( ){
    chute = document.querySelector("input");
    chute.value = "";

}

function reiniciarJogo(){
    numeroSecreto = gerarNumeroAleatorio();
    limparCampo();
    tentativas = 1;
    exibirMensagemInicial();
    document.getElementById("reiniciar").setAttribute("disabled", true);
}