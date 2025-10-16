const num = [1,2,3,4,5,6,7,8,9,10,12,13,14,15,16,17]
function returnEven(num){
    sortedArray = num.filter(n => n % 2==0)
    return sortedArray
}
console.log(returnEven(num))