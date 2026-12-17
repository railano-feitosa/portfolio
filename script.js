const hora = new Date().getHours();

let saudacao;

if (hora < 12) {
    saudacao = "Bom dia!";
} else if (hora < 18) {
    saudacao = "Boa tarde!";
} else {
    saudacao = "Boa noite!";
}

document.getElementById("saudacao").textContent = saudacao + " Seja bem-vindo ao meu portfólio.";

let cliques = 0;

document.getElementById("botao-surpresa").addEventListener("click", function() {
    cliques = cliques + 1;

    let texto;

    if (cliques === 1) {
        texto = "Você clicou 1 vez!";
    } else if (cliques < 5) {
        texto = "Você já clicou " + cliques + " vezes!";
        } else if (cliques === 10) {
        texto = "10 cliques! Número redondo!";
    } else if (cliques === 50) {
        texto = "50?! Você venceu o botão!";
    } else {
        texto = "Uau, " + cliques + " cliques! Você gostou do botão, né?";
    }

    document.getElementById("mensagem").textContent = texto;
});