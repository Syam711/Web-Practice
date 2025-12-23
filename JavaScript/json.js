// JSON.stringify()
// JSON.parse()

let ob = {
    title : "Greatest Estate Developer",
    protoganist : "Lloyd",
    genere : "comedy",
    rating : 10
}

document.writeln(ob)
document.writeln(ob.title)
console.log(ob)

let jsonOb = JSON.stringify(ob)

document.writeln(jsonOb) 
document.writeln(jsonOb.title) // returns undefined
console.log(jsonOb)

let jsonToOb = JSON.parse(jsonOb)
document.writeln(jsonToOb)