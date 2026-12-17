// We want to create a 16x16 grid of SQUARE divs
// How do we do this?
// Firstly let's create a 16 boxes
let divNumber = 1;
let outerGrid = document.querySelector(".outer-grid");

//This creates a box with associated classnames
for(let i=1; i < 257; i ++){
    let div = document.createElement('div');
    div.classList.add("box","box" + divNumber);
    outerGrid.append(div);
    divNumber += 1;
    
}

// The grid itself is 16x16 which means 16 boxes by 16 boxes
