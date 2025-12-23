// function print(n){
//     for (let i=1; i<=n; i++) console.log(i);
// }
// let n = Number(prompt('Rnter a number: '))
// print(n)

// let foo = function (){
//     console.log("Anonymous Function")
// }
// foo()
// foo()

let foo = (a, b)=>{
    console.log(`a is ${a} and b is ${b}`)
}

let mul = (a, b)=>a*b
let even = a => a%2==0

foo(1, 2)
console.log(mul(4, 6))
console.log(even(1000))