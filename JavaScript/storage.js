//! Session storage
// sessionStorage.setItem("username","Gunavathi")

// let s=sessionStorage.getItem("username")

// document.writeln(s)

// sessionStorage.setItem("Age",21)

// let a=sessionStorage.getItem("Age")

// document.writeln(a)

// sessionStorage.removeItem("Age")

// sessionStorage.clear()

//! Local Stoarge

// localStorage.setItem("username","Likhith")

// let n=localStorage.getItem("username")
// document.writeln(n);


// localStorage.setItem("password","likhith@123")

// let p=localStorage.getItem("passsword")
// document.writeln(p);

// localStorage.removeItem("password")

// localStorage.clear()


// let array=["hulk","ant-man","spiderman","thor"]
// localStorage.setItem("arr",JSON.stringify(array))

// let a=JSON.parse(localStorage.getItem("arr"))

// console.log(a);

let obj={
    emp_name:"John",
    emp_id:897,
    salary:30000000
}

localStorage.setItem("object",JSON.stringify(obj))

let b=JSON.parse(localStorage.getItem("object"))

console.log(b);