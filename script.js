const fahrenheit = Number(prompt("Enter a temperature in Fahrenheit:"));

const celsius = ((fahrenheit - 32) * 5) / 9;

console.log(
  fahrenheit +
    " degrees Fahrenheit is " +
    celsius.toFixed(1) +
    " degrees Celsius",
);
