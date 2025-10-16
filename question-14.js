// let wordString = prompt("Enter a sentence") 
function isPalindrome(str){
    let word = str.toLowerCase().replace(/[^a-z0-9]/g,'')
    let reverse = word.split('').reverse().join('')
    return word === reverse
}

let testString = "A man, a plan, a canal, Panama!"
let testString2 = "This is just a sample string:)"
console.log(isPalindrome(testString))
console.log(isPalindrome(testString2))