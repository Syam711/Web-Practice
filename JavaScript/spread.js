// ... is used and spead is a operator
// resr is used to pack and spread is used to unpack


let arr = [1, 2, 3, 4, 5]
function add(a, b){
    return a+b
}

console.log(add(arr))
console.log(add(...arr))

function mul(a, b, ...arr){
    console.log(arr)
    return a*b
}

console.log(mul(...arr))