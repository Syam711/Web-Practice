// async function tmp(){
//     let response = await fetch('https://fakestoreapi/products')
//     let jsonRes = await response.json()
//     localStorage.setItem('products', JSON.stringify(jsonRes))
// }

// tmp()

function area(r){
    return 3.14*r*r
}
function perimeter(r){
    return 2*3.14*r
}
function calculate(r, logic){
    return logic(r)
}
console.log(calculate(2, area))
console.log(calculate(5, perimeter))