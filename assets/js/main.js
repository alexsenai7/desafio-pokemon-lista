const pokemonList = document.getElementById('pokemonList');
const loadMoreButton = document.getElementById('loadMoreButton');
const limit = 10;
let offset = 0;
const maxRecords = 151;

function loadPokemonItens(offset, limit) {
    function convertePokemonToLi(pokemon) {
        return `

    <li class="pokemon ${pokemon.type}">
            <span class="number">#${pokemon.number}</span>
            <span class="name">${pokemon.name}</span>
            
            <div class="detail">
               <ol class="types">
                  ${pokemon.types.map(type => `<li class="type ${type}">${type}</li>`).join('')}
               </ol>

               <img class="rotacionar-Y-180" src="https://img.pokemondb.net/artwork/vector/large/${pokemon.name}.png"
                  alt="${pokemon.name}">
            </div>
         </li>
         `
    }
    pokeApi.getPokemons(offset, limit).then((pokemons = []) => {
        const newHtml = pokemons.map(convertePokemonToLi).join('');
        pokemonList.innerHTML += newHtml;
    });
}

loadPokemonItens(offset, limit);



loadMoreButton.addEventListener('click', () => {
    offset += limit;

    const qtdRecordNextPage = offset + limit;

    // limitando o limite dos pokémons
    if (qtdRecordNextPage >= maxRecords) {
        const newLimit = maxRecords - offset;
        loadPokemonItens(offset, newLimit);

        // remover o botão
        loadMoreButton.parentElement.removeChild(loadMoreButton);
        return;
    } else {
        loadPokemonItens(offset, limit);
    }

});