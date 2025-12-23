fetch("https://fake.jsonmockapi.com/products")
.then(val=> val.json())
.then(val => console.log(val))