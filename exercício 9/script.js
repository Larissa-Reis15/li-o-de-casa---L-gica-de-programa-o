let nomes = [];

for(let i = 0; i < 20; i++){
  let nome = prompt("Digite o " + (i + 1) + "º nome: ");
  nomes.push(nome);
}
nomes.sort();
console.log("Nomes em ordem alfabética");

for(let i = 0; i < nomes.length; i++){
  console.log(i + "-" + nomes[i]);
}

let pesquisa = prompt("Digite um nome para pesquisar:");
let indice = nomes.indexOf(pesquisa);

if(indice != -1){
  console.log("Nome encontrado no índice: " + indice);
}else{
  console.log("Nome não encontrado.");
}