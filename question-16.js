function sortByLength(string) {
    sortedString = string.slice().sort((a,b)=> a.length - b.length)
    return sortedString
}
let arrayOfString = ['this','is','just','a','sample','string','programming']


console.log('Original array',arrayOfString)
console.log('Sorted array', sortByLength(arrayOfString))