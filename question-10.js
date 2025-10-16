function wordPrifix(str){
    if(String.length === 0){
        return ""
    }
    let prifix = str[0]
    for(let i=0;i <str.length; i++){
        while(str[i].indexOf(prifix)!==0){
            prifix = prifix.slice(0,prifix.length-1)
        }
        if(prifix === ""){
            return ""
        }
    }
    return prifix
}
let word = ["flower","fly","flight","flow"]
console.log("Longest common prifix",wordPrifix(word))