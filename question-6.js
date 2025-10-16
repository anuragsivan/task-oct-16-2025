let input = prompt('Enter integers with spaces')
let number =input.split("").map(Number)

let sum = 0
for(let i=0;i<number.length;i++){
    if(number[i] %3===0){
        sum += number[i]
    }
}
console.log('Sum of number:',sum )
