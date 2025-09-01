const peso = document.getElementById("peso");
const altura = document.getElementById("altura");
const botao = document.getElementById("calcular-btn");
const resultado  = document.getElementById("resultado");
const classificacao = document.getElementById("classificacao");

botao.addEventListener("click", function(event) {
    event.preventDefault();

    const valorPeso = parseFloat(peso.value);
    const valorAltura = parseFloat(altura.value);

    if (!valorPeso || !valorAltura || valorPeso<=0 || valorAltura<=0) {
        resultado.textContent = "Por favor, insira valores válidos!";
        classificacao.textContent = "";
        return;
    }

    const imc = calcularImc(valorPeso, valorAltura);
    resultado.textContent = `Seu IMC é ${imc.toFixed(2)}`;

    let textoClassificacao;

    if (imc < 18.5) {
        textoClassificacao = "Abaixo do peso!";
    } else if (imc < 25){
        textoClassificacao = "Peso normal!";
    } else if (imc <30) {
        textoClassificacao = "Sobrepeso!";
    } else {
        textoClassificacao = "Obesidade!";
    
    }

    classificacao.textContent = textoClassificacao;

});

function calcularImc(peso, altura) {
  return peso / (altura * altura);

}