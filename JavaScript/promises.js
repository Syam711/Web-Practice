// let promise = new Promise((resolve, reject) => {
//     let res = confirm("Are you happy...!")

//     if (res) {
//         resolve("Get out of your comfort zone re")
//     }
//     else {
//         reject("Life can be hard sometimes")
//     }
// })

// promise.then((response)=>{
//     console.log(response)
// })
// .catch((response=>{
//     console.log(response)
// }))
// .finally(()=>{
//     console.log("Try hard...")
// })

let products = fetch('https://fakestoreapi.com/products')
.then((res)=>{
    return res.json();
})
.then((res)=>{
    res.forEach((val)=>{
        console.log(val)
    })
})
.catch((res)=>console.log(res))
.finally(()=>console.log('Promise executed...'))

