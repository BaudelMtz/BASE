//Funcion tradicional
function sumar(a, b) {
  return a + b;
}
console.log("Suma tradicional:", sumar(3, 4));

const sumarArrow = (a, b) => a + b;
console.log("Suma con arrow:", sumarArrow(3, 4));

const cuadrado = x => x * x;
console.log("El cuadrado de 5 es:", cuadrado(5)); // Muestra "El cuadrado de 5 es: 25"

const numbers = [1, 2, 3, 4, 5];

const dobles = numbers.map(n => n * 2);
console.log("Dobles:", dobles); // Muestra "Dobles: [2, 4, 6, 8, 10]"

const pares = numbers.filter(n => n % 2 === 0);
console.log("Pares:", pares); // Muestra "Pares: [2, 4]"

const user = {
  name: "Ana",
  normalFunction: function() {
    console.log("Normal:", this.name);
  },
  arrowFunction: () => {
    console.log("Arrow:", this.name);
  }
};

user.normalFunction(); // Muestra "Normal: Ana"
user.arrowFunction(); // Muestra "Arrow: undefined"