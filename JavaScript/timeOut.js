console.log("Start")

let t = setTimeout(()=>{
    console.log('Happy Birthday')
}, 1000)

console.log("End")

let i = setInterval(()=>{
    console.log("Heartful wishes")
}, 2000);

function clrTime(){
    clearTimeout(t);
    console.log("stopped timeout")
}

function clrInt(){
    clearInterval(i);
    console.log("Stopped Interval")
}