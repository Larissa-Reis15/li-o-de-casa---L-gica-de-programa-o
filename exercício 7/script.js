let a = parseFloat(prompt("Digite o primeiro valor, pls:"));
let b = parseFloat(prompt("Digite o segundo valor, pls:"));
let c = parseFloat(prompt("Digite o terceiro valor, pls:"));

let soma;

if(a < b && a < c){
  soma = b + c;
}else if(b < a && b < c){
  soma = a + c;
}else{
  soma = a + b;
}

console.log('a soma dos dois maiores é:' + soma);