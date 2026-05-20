const fahrenheit = Number(prompt("Ingresa una temperatura en Fahrenheit:"));

const celsius = ((fahrenheit - 32) * 5) / 9;

console.log(
  fahrenheit +
    " grados Fahrenheit son " +
    celsius.toFixed(1) +
    " grados Celsius",
);
