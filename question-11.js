let num = Number(prompt("Enter a number"))
if(num < 0){
    console.log("Negative number cannot be perfect square")
}
sqr = Math.sqrt(num)
if(Number.isInteger(num)){
    console.log(num + " Is a perfect squarer")
} else{
    console.log(num +"  Is not a Perfect Square")
}
