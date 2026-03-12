/*
Crie uma função que receba um array de números e retorne a soma de todos os números que forem pares. Se não houver números pares, a soma deve ser 0.
*/

let inteiros = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

somaPar(inteiros)

function somaPar(inteiros) {
    let soma = 0
    
    for (let i = 0; i < inteiros.length; i++) {
        if (inteiros[i] % 2 === 0) {
            soma += inteiros[i]
        }
    }
    return soma
}