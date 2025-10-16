function isAnagram(word1, word2){
    if (word1.length !== word2.length){
        return false
    }
    sortedArray1 = word1.split('').sort().join('')
    sortedArray2 = word2.split('').sort().join('')
    return sortedArray1 === sortedArray2
} 
console.log(isAnagram('care','race'))
console.log(isAnagram('hello','world'))
console.log(isAnagram('restful','fluster'))