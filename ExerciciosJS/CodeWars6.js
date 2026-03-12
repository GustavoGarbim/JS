/*
Escreva uma função findNeedle()que receba uma arraylista cheia de lixo, mas que contenha um único elemento."needle"

Após a sua função encontrar a agulha, ela deverá retornar uma mensagem (em formato de texto) que diga:

"found the needle at position " Além disso, index que encontrou a agulha.
*/


let haystack_1 = ['3', '123124234', undefined, 'needle', 'world', 'hay', 2, '3', true, false]

console.log(findNeedle(haystack_1))

function findNeedle(haystack) {
    for(let i = 0; i<haystack.length; i++){
        if(haystack[i] == 'needle'){
            return "found the needle at position " + i
        }
    }
}