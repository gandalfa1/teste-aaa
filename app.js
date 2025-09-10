// Função para calcular IMC recebendo os valores como parâmetro
function calcularIMC(Peso, Altura) {
    let divisor = Altura * Altura;
    let imc = Peso / divisor;
    return imc; // retorna o valor para poder usar depois
}

// Função para perguntar informações e chamar o cálculo
function perguntarInfo() {
    let altura = parseFloat(prompt('Insira sua altura em metros:'));
    let peso = parseFloat(prompt('Insira seu peso em kg:'));

    let imc = calcularIMC(peso, altura); // passando como parâmetro
    alert(`Seu IMC é ${imc.toFixed(2)}`);
}

// Chamada principal
perguntarInfo();

function calcularFatorial(numero) {
    let fatorial = 1;
    for (let i = 1; i <= numero; i++) {
        fatorial *= i;
    }
    alert(`O fatorial é ${fatorial}`); 
}

Numero = prompt('Insira um numero');
calcularFatorial(Numero);

function convertendoDolarParaReais (valorDolar, valorConverter) {
    let calculoConversao = valorConverter*valorDolar; 
    alert(`A conversão é ${calculoConversao.toFixed(2)}`);

}

let ValorDolar = 4.80; 
let ValorConverter =  parseFloat(prompt('Insira o valor a converter para reais'));
convertendoDolarParaReais(ValorDolar,ValorConverter); 

function calculoAreaPerimetro (altura, largura) {
     let perimetro = altura*2 + largura*2; 
     let area = altura*largura; 
     alert(`O perimetro é ${perimetro.toFixed(2)} e a area é ${area.toFixed(2)}`);

}
let Altura = parseFloat(prompt('Entre com a altura'));
let Largura = parseFloat(prompt('Entre com a largura')); 
calculoAreaPerimetro(Altura, Largura);

function calcularAreaPerimetroCirculo(raio) { 
    let perimetroCircular = 2*pi*raio; 
    let areaCircular = pi*(raio*raio); 
    alert(`O perimetro é ${perimetroCircular.toFixed(2)} e a area é ${areaCircular.toFixed(2)}`);
}

let pi = 3.14; 
let Raio = parseFloat(prompt('Entre com o raio do local')); 
calcularAreaPerimetroCirculo(Raio); 

function tabuada(numeroTabuada) {
    let multiplicador = 1; 
    let resultado = ""
    while (multiplicador <= 10){
    let multiplicacao = numeroTabuada*multiplicador; 
    resultado += `${numeroTabuada} x ${multiplicador} = ${multiplicacao}\n`;
    multiplicador++
    
}
alert(resultado)
}

let NumeroTabuada = parseInt(prompt('Entre com um numero inteiro')); 
tabuada(NumeroTabuada);