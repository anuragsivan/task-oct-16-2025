let str = "programming is fun"
let reverseString = str.split(' ').map(word => word.split('').reverse().join('')).join(' ')
console.log(reverseString)