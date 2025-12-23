let con = document.querySelector('.container')

fetch('https://fakestoreapi.com/products')
.then((res)=>res.json())
.then((res)=>{
    res.forEach((product)=>{
        console.log(product)
        let card = document.createElement('div');
        card.setAttribute('class', 'card');
        card.innerHTML = `
            <img src=${product.image} alt="Not available" width="250" height="250"/>
            <h3>${product.title}</h3>
            <h4> Price : $ ${product.price} </h4>
            <button>Buy Now </button>
        `
        con.append(card);
    })
    
})