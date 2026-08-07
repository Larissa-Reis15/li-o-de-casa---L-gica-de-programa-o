function calculoDoSalario(carrosVendidos, totalVendas, salario, comissao) {

  let comissaoTotal = carrosVendidos * comissao;
  let totalEmVendas = 0.05;
  let salarioFinal = salario + comissaoTotal + totalEmVendas;

    console.log('O salário final do vendedor é: R$' + salarioFinal.toFixed(2));

    return salarioFinal;
}

calculoDoSalario(3, 90000, 2000, 350)