let arr = ["cat", "dog","elephant","tiger"] 
let longestWord = []
let maxLength = 0
for(let i=0;i<arr.length; i++){
    if(arr[i].length > maxLength){
        maxLength = arr[i].length
    }
}
for(let i = 0; i<arr.length; i++){
    if(arr[i].length === maxLength){
        longestWord.push(arr[i])
    }
}
console.log('The longest element in the array is', longestWord)

