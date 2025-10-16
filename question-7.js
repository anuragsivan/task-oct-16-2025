let sentence = prompt("Enter a sentence")
let word = sentence.split(" ")
let longestWord = []
let maxLength = 0

for(let i=0;i<word.length; i++){
    if(word[i].length >maxLength){
        maxLength = word[i].length
    }
}
for(let i = 0;i<word.length;i++)
    if(word[i].length === maxLength){
        longestWord.push(word[i])
    }

console.log("The longest words in the sentence:", longestWord)