
let divNumber = 1;
let outerGrid = document.querySelector(".outer-grid");

//This creates a box with associated classnames
for(let i=1; i < 257; i ++){
    let div = document.createElement('div');
    div.classList.add('box','box' + divNumber);
    outerGrid.append(div);
    divNumber += 1;
    
}

let box = document.querySelectorAll(".box");

document.querySelectorAll('.box').forEach((box) => {
    box.addEventListener('mouseenter', () => {
    // What this does is whenever the mouse hovers over the element, the classname 'is-hovered' is added
    // This is constantly checked always listening
    if(box.className != 'is-hovered'){
        box.classList.add('is-hovered');

    }
    
})
})
