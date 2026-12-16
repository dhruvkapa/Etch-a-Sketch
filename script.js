// We want to create a 16x16 grid of SQUARE divs
// How do we do this?
// Firstly let's create a 16 boxes
let divNumber = 1;
let outerGrid = document.querySelector(".outer-grid");

//This creates a box with associated classnames
for(let i=1; i < 17; i ++){
    let div = document.createElement('div');
    div.style.height = "50px";
    div.style.width = "50px";
    div.classList.add("box","box" + divNumber);
    outerGrid.append(div);
    divNumber += 1;
    
}

// What I want to do now is to make the boxes appear on the screen in html
// They are already appended, I need to give them a height and a width 
