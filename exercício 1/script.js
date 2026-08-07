let custoDeFabrica = 887950;
let distibuidor = 0.28;
let impostos = 0.45;

let valorDistribuidor = custoDeFabrica * distibuidor;
let valorImpostos = custoDeFabrica * impostos;
let custoFinal = custoDeFabrica + valorDistribuidor + valorImpostos;

console.log(custoFinal)