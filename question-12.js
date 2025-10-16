function largestThreeNum(num) {
    if (num.length < 3){
        console.log("Array must have three numbers")
        return null;
    }
    num.sort((a,b) => b-a)

    let largesThree = num.slice(0,3)
    return largesThree
}

console.log(largestThreeNum([1,2,3,4,5,6]))
console.log(largestThreeNum([-1,-4,-5,-2]))