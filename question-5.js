function frequencyCounter(str){
 const freq ={}
 for(let i= 0;i< str.length;i++){
    const letter = str[i]
    freq[letter] = (freq[letter] || 0)+1  
 }
 return freq
}
const input = prompt("Enter a word")
console.log(frequencyCounter(input))
