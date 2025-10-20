const {http} = require('../../plugins')

// const getPokemonById = async (id) => {
//     const url = `https://pokeapi.co/api/v2/pokemon/${id}`;

//     const pokemon = await http.get(url);
//     return pokemon.name;
// }



// module.exports = {
//     getPokemonById,
// }

const getProductById = async (id) => {
    const url = `https://fakestoreapi.com/products/${id}`;
    const product = await http.get(url);
    return product.title;
}

module.exports = {
   getProductById,
}