function converterFahrenheitPraCelsius(Fahrenheit){
  let Celsius = ((Fahrenheit - 32) *5)/9;

  console.log(`${Fahrenheit}F equivale a ${Celsius}ºC`)

  return Celsius;
}

converterFahrenheitPraCelsius(212);