/*
Você deve criar uma torre de '*', tendo andares e sendo espaçadas corretamente.
Vai ser entregue um numero, esse numero deve definir a quantidade de andares da torre.
*/

let torre = 3

towerBuilder(torre)

function towerBuilder(nFloors) {
    let torree = []

    for(let i = 0; i<nFloors; i++){
        let andar = ""
        for(let x = 0; x<nFloors - i - 1; x++){
            andar += " "
        }
        for(let u = 0; u< (i * 2) + 1; u++){
            andar += "*"
        }
        for(let x = 0; x<nFloors - i - 1; x++){
            andar += " "
        }
        torree.push(andar)
    }
    return torree
}