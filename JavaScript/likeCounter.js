let c = 0;
function count(){
    c++;
    document.getElementById("like-count").innerText = c;
}

let area = document.getElementById("comment-area");
area.style.display = 'none';
function comment(){
    let area = document.getElementById("comment-area");
    if (area.style.display=='none') area.style.display = 'block';
    else area.style.display = 'none';
}