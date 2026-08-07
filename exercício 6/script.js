function duracaoDoJogo(horaInicio, horaFinal){
  let duracao;

  if(horaFinal > horaInicio){
    duracao = horaFinal - horaInicio;
  }else{
     duracao = (24 - horaInicio) + horaFinal;
  }
   
  console.log(`O jogo durou ${duracao} hora(s)`)

  return duracao;
}

duracaoDoJogo(10, 16);
duracaoDoJogo(23, 6);
duracaoDoJogo(9, 9);