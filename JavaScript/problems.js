// let word = prompt("Enter a String")
// word.toLowerCase()
// let l = 0
// for (let i=0; i<word.length; i++){
//     if ('aeiou'.includes(word[i])) l++
// }
// console.log(word, l)

// let spaced = prompt("Enter a string")
// let s = ''
// for (const i of spaced){
//     if (i !== ' ') s+=i
// }
// console.log(s)

let arr = [1, 2, 3, 4, 5, 6, 7]
console.log(arr.filter((val)=>val%2!==0).reduce((acc, val)=>acc+val, 0))
console.log(arr.reduce((sum, val)=>{
    if (val%2!==0) return sum+val
    else return sum+0
}))
console.log(arr.filter((val)=>val%2===0).map((val)=>val*val))