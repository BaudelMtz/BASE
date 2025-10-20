
// --- Ejecución de Actividades Previas ---
// Usamos 'require' para ejecutar el código dentro de estos archivos.
// require('./actividades/actividad5/variables-entorno');
// require('./actividades/actividad6/destructuring');
// require('./actividades/actividad7/callbacks');
// require('./actividades/actividad8/arrowFunctions');
// require('./actividades/actividad9/01-ejemplo-basico-promise');
// require('./actividades/actividad9/02-ejemplo-login-promise');
// require('./actividades/actividad9/03-ejemplo-encadenamiento-promise');

// const { getPokemonById } = require('./actividades/actividad10/promises');

//     console.log ('--- Iniciando Actividad 10: Búsqueda de Pokémon con Promesas ---');

//     getPokemonById(4) // Buscando a Charmander
//     .then (pokemon => console.log ('Pokémon encontrado:', pokemon))
//     .catch (err => console.error ('Error:', err))
//     .finally ( () => console.log ("--- Finalizó la Actividad 10 ---\n") );

// --- Ejecución de la Actividad 11 (Async/Await) ---
// Importamos la función 'getPokemonById' usando require.
// const { getPokemonById } = require('./actividades/actividad11/async-await11');

// console.log('--- Iniciando Actividad 11: Búsqueda de Pokémon ---');

// // Llamamos a la función y manejamos el resultado con .then() y .catch()
// getPokemonById(6) // Buscando a Charizard
//   .then(pokemon => console.log('Pokémon encontrado:', pokemon))
//   .catch(err => console.error('Error:', err))
//   .finally(() => console.log("--- Finalizó la Actividad 11 ---\n"));

// --- Ejecución de la Actividad 12 (Manejo de Errores con Async/Await) ---
//require('./actividades/actividad12/async-await12');  


// // --- Ejecución de la Actividad 13 (Patrón Adaptador) ---
// require('./plugins');

// const { getProductById } = require('./actividades/actividad13/async-await-patronAdapter');

// console.log('--- Iniciando Actividad 13: Búsqueda de Producto ---');
// getProductById(6)
//   .then(product => console.log('Producto encontrado:', product))
//   .catch(err => console.error('Error:', err))
//   .finally(() => console.log("--- Finalizó la Actividad 13 ---"));

// --- Ejecución de la Actividad 14 ---

require('./plugins');

const { getProductById } = require('./actividades/actividad14/axios');

console.log ("--- Iniciando Actividad 14: Búsqueda de Producto con Axios ---");

getProductById (2)
.then (product => console.log (product))
.catch (error => console.error ('Por favor intente de nuevo') )
.finally ( () => console.log ("Finalizamos") );