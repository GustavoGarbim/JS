/*
Complete a função para que ela calcule a média das três notas passadas como parâmetro e retorne o valor da letra correspondente a essa nota.
*/

let s1 = 100
let s2 = 50
let s3 = 70

console.log(getGrade(s1, s2, s3))

function getGrade(s1, s2, s3){
    let media = (s1 + s2 + s3) / 3
    let nota
    
    if(90 <= media && media <= 100)
        nota = 'A'
        else if(media >= 80)
            nota = 'B'
            else if( media >= 70)
                nota = 'C'
                else if(media >= 60)
                    nota = 'D'
                    else
                        nota = 'F'
    return nota
}