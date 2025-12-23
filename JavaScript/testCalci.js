function calculate(){
    let a = document.querySelector("#a").value;
    let b = document.querySelector("#b").value;
    let op = document.querySelector("#operation").value;
    let res = document.querySelector(".res");
    document.querySelector(".result").style.display = 'block';
    a = Number(a);
    b = Number(b);
    if (op==='add'){
        res.innerText = a+b;
    }
    else if (op==='sub') {
        res.innerText = a-b;
    }
    else if (op==="div") {
        if (b==0) res.innerText = 'Inf';
        else res.innerText = a/b;
    }
    else res.innerText = a*b;

}