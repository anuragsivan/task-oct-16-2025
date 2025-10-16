let arr = [10,11,12,13,14,17,18,19]
let n = arr.length +1
let total = (n*(n+1)/2)
sum = 0

for(let i=0;i<arr.length; i++){
    sum += arr[i]
}
    let missingNum = total -sum
console.log("the missing number is:", missingNum)
