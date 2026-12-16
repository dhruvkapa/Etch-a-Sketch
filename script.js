// We want to create a 16x16 grid of SQUARE divs
// How do we do this?
// Firstly let's create a 16 boxes
let divNumber = 1;
let outerGrid = document.querySelector(".outer-grid");

//This creates a box 
for(let i=1; i < 17; i ++){
    let div = document.createElement('div');
    div.classList.add("box","box" + divNumber);
    outerGrid.append(div);
    divNumber += 1;
    
}
