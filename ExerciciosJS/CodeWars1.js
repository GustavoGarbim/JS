function areYouPlayingBanjo(name){
    const primeiraLetra = name[0];
    if(primeiraLetra == 'r' || primeiraLetra == 'R'){
        return name + " plays banjo";
    }
    else{
        return name + " does not play banjo"
    }
}