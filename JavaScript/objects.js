ob = {}
ob.name = "Syam"
ob["age"] = 22
ob.status = 'Offline'
console.log(ob)

delete ob.status
console.log(ob)

ob2 = new Object(ob)
console.log(ob2)
delete ob.age
console.log(ob)
console.log(ob2)
