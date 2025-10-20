const person = {
    firstName: "David",
    lastName: "Martinez",
    age: 22,
};

let { firstName, lastName } = person;
console.log(firstName);

let { firstName: fName, lastName: lName, country = "Mexico" } = person;
console.log('Pais: ', country);

let texto = "Esta es una cadena de texto";

let [s1, s2, s3, s4, s5, s6, s7, s8] = texto;
console.log(s6);

const fruits = ["Bananas", "Oranges", "Apples", "Mangos", "Watermelon"];
let [fruit1, fruit2, ...fruit5] = fruits;
console.log(fruit5);

const numbers = [10, 20, 30, 40, 50, 60, 70];
const [a, b, ...restNumbers] = numbers;
console.log(restNumbers);

const { PORT: port = 3000, HOST: host = "localhost" } = process.env;
console.log(`Server running at http://${host}:${port}/`);

