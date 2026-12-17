
let divNumber = 1;
let outerGrid = document.querySelector(".outer-grid");

//This creates a box with associated classnames
for(let i=1; i < 257; i ++){
    let div = document.createElement('div');
    div.classList.add('box','box' + divNumber);
    outerGrid.append(div);
    divNumber += 1;
    
}

// We will now work on the hover effect
// What we want is to make it so that 
/*
1. When we hover on the associated square we call a function
2. This function will change the square color to black #000000

The question is how do we make it so that the hover effect applies to a certain class
It's just a css transform tool that we use, no javascript. 
The problem is that it's not permanent, how do we make it permanent

The strange thing is now that it only highlights the first box and not all the other boxes
*/


document.querySelectorAll('.box').forEach((box) => {
    box.addEventListener('mouseenter', () => {
    box.classList.add('is-hovered');

})
})



