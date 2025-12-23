document.addEventListener("submit", (e)=>{
    e.preventDefault();
    let res = document.querySelector(".res");
    let dob = document.querySelector('#dob').value
    dob = new Date(dob);
    let present = new Date();

    let yearDiff = present.getFullYear() - dob.getFullYear();
    let monthDiff = present.getMonth() - dob.getMonth();
    let dateDiff = present.getDate() - dob.getDate();
    
    if (dateDiff < 0){
        dateDiff += 30;
        monthDiff--;
    }

    if (monthDiff < 0){
        yearDiff--;
        monthDiff += 12;
    }

    if ( yearDiff < 0){
        res.innerText = "Invalid DOB";
        return;
    }

    res.innerText = `${yearDiff}yrs ${monthDiff}mons ${dateDiff}days`;
})