// We want to create a 16x16 grid of SQUARE divs
// How do we do this?
// Firstly let's create a 16 boxes
let divNumber = 1;
let outerGrid = document.querySelector(".outer-grid");

//This creates a box with associated classnames
for(let i=1; i < 17; i ++){
    let div = document.createElement('div');
    div.classList.add("box","box" + divNumber);
    outerGrid.append(div);
    divNumber += 1;
    
}

// I want to make the parent container the "outer-grid" class to have a certain width that fits all 
// the elements on the page
// Well firstly, we know that the parent container is a square
// So we have to make the height and width a square and then fit the elements inside the square

// How do we make the parent container a square
