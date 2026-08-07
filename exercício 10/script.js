let codigo = prompt("Digite o código do empregado: ");
let anoDeNascimento = Number (prompt("Digite o seu ano de nascimento: "));
let anoDeIngresso = Number (prompt("Digite o ano em que ingressou na empresa: "));
let anoAtual = Number (prompt("Digite o ano atual: "));

let idade = anoAtual - anoDeNascimento;
let tempoTrabalhado = anoAtual - anoDeIngresso;

console.log("Código: " + codigo);
console.log("idade: " + idade);
console.log("tempo Trabalhado: " + tempoTrabalhado);

if(idade >= 65 ||tempoTrabalhado >30||
  (idade >=60 && tempoTrabalhado >25)){
    console.log("Requer Aposentadoria");
  }else{
    console.log("Não Requer Aposentadoria");
  }