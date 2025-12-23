let ul = document.createElement("ul")
let arr = ['java', 'python', 'sql', 'javascript', 'react']
document.body.append(ul)
for (let i=0; i<5; i++){
    let li = document.createElement("li")
    li.innerText = arr[i]
    ul.append(li)
}
let li = document.createElement("li")
li.innerText = "Web"
ul.prepend(li)

let div = document.querySelector('.new')
div.innerHTML = `
    <ol>
        <li> New 1 </li>
        <li> New 2 </li>
`
let ol = div.querySelector("ol")
ol.setAttribute("type", "A")

