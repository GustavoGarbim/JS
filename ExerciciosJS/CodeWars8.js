
/*
Você mora na cidade de Cartesia, onde todas as ruas são dispostas em uma grade perfeita. 
Você chegou dez minutos adiantado para um compromisso, então decidiu aproveitar a oportunidade para dar uma pequena caminhada. 
A cidade fornece aos seus cidadãos um aplicativo gerador de caminhadas em seus celulares. 
Cada vez que você pressiona o botão, ele envia uma sequência de letras representando direções para caminhar (ex.: ['n', 's', 'w', 'e']). 
Você sempre caminha apenas um quarteirão para cada letra (direção) e sabe que leva um minuto para atravessar um quarteirão. 
Portanto, crie uma função que retorne verdadeiro se a caminhada sugerida pelo aplicativo levar exatamente dez minutos (você não quer chegar adiantado nem atrasado!) e, 
claro, o levará de volta ao ponto de partida. Caso contrário, retorne falso.
*/


let walk = ['n','s','n','s','n','s','n','s','n','s']

isValidWalk(walk)

function isValidWalk(walk) {
    let x = 0
    let y = 0

    if(walk.length !== 10){
        return false
    }
    
    for(let i = 0; i<walk.length; i++){
        if(walk[i] == 'n'){
            y++
        }
        else if(walk[i] == 's'){
            y--
        }
        else if(walk[i] == 'e'){
            x++
        }
        else if(walk[i] == 'w'){
            x--
        }
    }
    if(x == 0 && y == 0)
        return true
    else
        return false
}