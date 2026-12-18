
let divNumber = 1;
let outerGrid = document.querySelector(".outer-grid");

//This creates a box with associated classnames
for(let i=1; i < 257; i ++){
    let div = document.createElement('div');
    div.classList.add('box','box' + divNumber);
    outerGrid.append(div);
    divNumber += 1;
    
}


document.querySelectorAll('.box').forEach((box) => {
    box.addEventListener('mouseenter', () => {
    box.classList.add('is-hovered');

})
})


/*
Now what I want to do is add a button for making a gradient effect, where the color starts grey and gets darker 
with each over

1. Create a button with the word "Gradient Effect"
2. When you click this button, a function should execute that
    - Resets the grid back to the original color
    - then every hover effect causes the color to get darker

*/

let gradientEffect = document.querySelector(".gradient-effect");

gradientEffect.addEventListener("click", (event) => {
    // Reset the grid back to original color
    document.querySelectorAll('.box').forEach((box) => {
    box.classList.remove('is-hovered');
    //Make the gradient-effect button active
    box.classList.add("gradient-effect-active");


})
});

box,

// What do I want to do now that gradient-effect-active is a class
// I want to start at 