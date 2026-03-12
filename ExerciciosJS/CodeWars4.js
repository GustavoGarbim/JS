/*
Considere um array/lista de ovelhas onde algumas ovelhas podem estar faltando em seus lugares. 
Precisamos de uma função que conte o número de ovelhas presentes no array (verdadeiro significa presente).
*/


let sheep = [true, undefined, false, true, undefined, null]

countSheeps(sheep)

function countSheeps(sheep) {
    let count = 0
    for(let i = 0; i<sheep.length; i++){
        if(sheep[i] != undefined && sheep[i] != null && sheep[i] == true){
            count++
        }
    }
    return count
}