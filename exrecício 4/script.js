function macas(quantidade){
  let custoTotal;

  if(quantidade <12){
    custoTotal = quantidade * 1.30;
  }else {
    custoTotal = quantidade * 1.00;
  }

  console.log(`Você comprou ${quantidade} maçãs. O preço final é R$ ${custoTotal.toFixed(2)}`)

return custoTotal
}

macas(13);
macas(11);